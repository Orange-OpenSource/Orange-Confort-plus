"use strict";
let localStorageServiceIsInstantiated;
class LocalStorageService {
    constructor() {
        if (localStorageServiceIsInstantiated) {
            throw new Error('LocalStorageService is already instantiated.');
        }
        localStorageServiceIsInstantiated = true;
    }
    setItem(key, value) {
        if (value === undefined) {
            return;
        }
        try {
            //@ts-ignore
            localStorage.setItem(`${PREFIX}${key}`, JSON.stringify(value));
        }
        catch (error) { /* quota or private mode */ }
        let storeEvent = new CustomEvent(`storage-${key}`, {
            bubbles: true
        });
        window.dispatchEvent(storeEvent);
    }
    getItem(key) {
        // @ts-ignore
        const raw = localStorage.getItem(`${PREFIX}${key}`);
        // @ts-ignore
        const value = safeJsonParse(raw, undefined);
        /* Self healing: a corrupted value is removed instead of breaking the app */
        if (raw !== null && value === undefined) {
            this.removeItem(key);
        }
        return Promise.resolve(value);
    }
    removeItem(key) {
        //@ts-ignore
        localStorage.removeItem(`${PREFIX}${key}`);
    }
}
