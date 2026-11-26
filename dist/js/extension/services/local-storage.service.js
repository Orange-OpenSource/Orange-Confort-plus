"use strict";
let localStorageServiceIsInstantiated;
class LocalStorageService {
    hostname = '';
    tabId;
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
    isExtensionContextAlive = () => {
        try {
            // @ts-ignore
            return !!(chrome?.runtime?.id && chrome?.storage?.local);
        }
        catch (error) {
            return false;
        }
    };
    requestTabId = () => {
        if (!this.isExtensionContextAlive()) {
            return;
        }
        try {
            chrome.runtime.sendMessage({ getTabId: true })
                .then(response => {
                this.tabId = response?.tabId;
            })
                .catch(() => { });
        }
        catch (error) { /* context gone */ }
    };
    fallbackSetItem(key, value) {
        try {
            // @ts-ignore
            window.localStorage.setItem(`${PREFIX}${key}-${this.hostname}`, JSON.stringify(value));
        }
        catch (error) { /* storage unavailable (private mode, quota) */ }
    }
    fallbackGetItem(key) {
        try {
            // @ts-ignore
            const raw = window.localStorage.getItem(`${PREFIX}${key}-${this.hostname}`);
            if (raw === null) {
                return undefined;
            }
            try {
                return JSON.parse(raw);
            }
            catch (error) {
                window.localStorage.removeItem(`${PREFIX}${key}-${this.hostname}`);
                return undefined;
            }
        }
        catch (error) {
            return undefined;
        }
    }
    setItem(key, value) {
        if (value === undefined) {
            return;
        }
        this.fallbackSetItem(key, value);
        if (!this.isExtensionContextAlive()) {
            this.notifyChange(key);
            return;
        }
        try {
            const writes = [
                // @ts-ignore
                chrome.storage.local.set({ [`${PREFIX}${key}-${this.hostname}`]: value }),
                // @ts-ignore
                chrome.storage.local.set({ [`latest-${PREFIX}${key}`]: value })
            ];
            // @note Special case to handle in-tab navigations and pause
            if (['is-opened', 'is-paused'].includes(key)) {
                if (!this.tabId) {
                    this.requestTabId();
                }
                else {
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
        }
        catch (error) {
            this.notifyChange(key);
        }
    }
    notifyChange = (key) => {
        window.dispatchEvent(new CustomEvent(`storage-${key}`, { bubbles: true }));
    };
    getItem(key) {
        if (!this.isExtensionContextAlive()) {
            return Promise.resolve(this.fallbackGetItem(key));
        }
        try {
            // @note Special case to handle in-tab navigations and pause
            if (['is-opened', 'is-paused'].includes(key) && this.tabId) {
                //@ts-ignore
                return chrome.storage.local.get([`${PREFIX}${key}-${this.tabId}`])
                    .then(datas => datas[`${PREFIX}${key}-${this.tabId}`])
                    .catch(() => this.fallbackGetItem(key));
            }
            //@ts-ignore
            return chrome.storage.local.get([`${PREFIX}${key}-${this.hostname}`]).then(datas => {
                if (datas[`${PREFIX}${key}-${this.hostname}`]) {
                    return datas[`${PREFIX}${key}-${this.hostname}`];
                }
                // @ts-ignore
                return chrome.storage.local.get([`latest-${PREFIX}${key}`])
                    .then(latest => latest[`latest-${PREFIX}${key}`]);
            }).catch(() => this.fallbackGetItem(key));
        }
        catch (error) {
            return Promise.resolve(this.fallbackGetItem(key));
        }
    }
    removeItem(key) {
        try {
            // @ts-ignore
            window.localStorage.removeItem(`${PREFIX}${key}-${this.hostname}`);
        }
        catch (error) { /* storage unavailable */ }
        if (!this.isExtensionContextAlive()) {
            return;
        }
        try {
            //@ts-ignore
            chrome.storage.local.remove([
                `${PREFIX}${key}-${this.hostname}`,
                `latest-${PREFIX}${key}`
            ])?.catch?.(() => { });
        }
        catch (error) { /* context gone */ }
    }
}
