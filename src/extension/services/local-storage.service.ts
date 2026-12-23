let localStorageServiceIsInstantiated: boolean;

class LocalStorageService {
	hostname: string = '';
	tabId: number;
	/* Last known values, kept in the content script only: they must never be
	   written in the storage of the visited page, which any script of the page
	   can read. Serialized because callers modify the objects they get. */
	private memory: Map<string, string> = new Map();

	constructor() {
		if (localStorageServiceIsInstantiated) {
			throw new Error('LocalStorageService is already instantiated.');
		}

		localStorageServiceIsInstantiated = true;

		this.hostname = window.location.hostname;
		this.requestTabId();
	}

	/* The extension context can be invalidated (extension reloaded / updated,
	   service worker recycled after a long inactivity). Every chrome.* call must
	   then stop throwing, otherwise the whole toolbar dies and the user has to
	   restart the browser. */
	private isExtensionContextAlive = (): boolean => {
		try {
			// @ts-ignore
			return !!(chrome?.runtime?.id && chrome?.storage?.local);
		} catch (error) {
			return false;
		}
	}

	private requestTabId = (): void => {
		if (!this.isExtensionContextAlive()) {
			return;
		}

		try {
			chrome.runtime.sendMessage({ getTabId: true })
				.then(response => {
					this.tabId = response?.tabId;
				})
				.catch(() => { /* service worker asleep or context gone */ });
		} catch (error) { /* context gone */ }
	}

	private setInMemory<T>(key: string, value: T): void {
		if (value !== undefined) {
			this.memory.set(key, JSON.stringify(value));
		}
	}

	private getFromMemory<T>(key: string): T {
		return this.memory.has(key) ? JSON.parse(this.memory.get(key)) : undefined;
	}

	setItem<T>(key: string, value: T): void {
		if (value === undefined) {
			return;
		}

		this.setInMemory(key, value);

		if (!this.isExtensionContextAlive()) {
			this.notifyChange(key);
			return;
		}

		try {
			const writes: Promise<any>[] = [
				// @ts-ignore
				chrome.storage.local.set({ [`${PREFIX}${key}-${this.hostname}`]: value }),
				// @ts-ignore
				chrome.storage.local.set({ [`latest-${PREFIX}${key}`]: value })
			];

			// @note Special case to handle in-tab navigations and pause
			if (['is-opened', 'is-paused'].includes(key)) {
				if (!this.tabId) {
					this.requestTabId();
				} else {
					// @ts-ignore
					writes.push(chrome.storage.local.set({ [`${PREFIX}${key}-${this.tabId}`]: value }));
				}
			}

			/* The listeners read the value back: they must never be notified
			   before the write is done, they would get the previous value
			   (multi-click buttons were one step behind). */
			Promise.all(writes)
				.catch(() => { })
				.then(() => this.notifyChange(key));
		} catch (error) {
			this.notifyChange(key);
		}
	}

	private notifyChange = (key: string): void => {
		window.dispatchEvent(new CustomEvent(`storage-${key}`, { bubbles: true }));
	}

	getItem<T>(key: string): Promise<T> {
		if (!this.isExtensionContextAlive()) {
			return Promise.resolve(this.getFromMemory<T>(key));
		}

		const memoryBeforeRead = this.memory.get(key);

		try {
			return this.readStorage<T>(key)
				.then((value: T) => {
					/* A value set or removed during the read is more recent */
					if (this.memory.get(key) === memoryBeforeRead) {
						this.setInMemory(key, value);
					}

					return value;
				})
				.catch(() => this.getFromMemory<T>(key));
		} catch (error) {
			return Promise.resolve(this.getFromMemory<T>(key));
		}
	}

	private readStorage<T>(key: string): Promise<T> {
		// @note Special case to handle in-tab navigations and pause
		if (['is-opened', 'is-paused'].includes(key) && this.tabId) {
			//@ts-ignore
			return chrome.storage.local.get([`${PREFIX}${key}-${this.tabId}`])
				.then(datas => datas[`${PREFIX}${key}-${this.tabId}`]);
		}

		//@ts-ignore
		return chrome.storage.local.get([`${PREFIX}${key}-${this.hostname}`]).then(datas => {
			if (datas[`${PREFIX}${key}-${this.hostname}`]) {
				return datas[`${PREFIX}${key}-${this.hostname}`];
			}

			// @ts-ignore
			return chrome.storage.local.get([`latest-${PREFIX}${key}`])
				.then(latest => latest[`latest-${PREFIX}${key}`]);
		});
	}

	removeItem(key: string): void {
		this.memory.delete(key);

		if (!this.isExtensionContextAlive()) {
			return;
		}

		try {
			//@ts-ignore
			chrome.storage.local.remove([
				`${PREFIX}${key}-${this.hostname}`,
				`latest-${PREFIX}${key}`
			])?.catch?.(() => { });
		} catch (error) { /* context gone */ }
	}
}
