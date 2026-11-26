"use strict";
let pathServiceIsInstantiated;
class PathService {
    path = '';
    constructor() {
        if (pathServiceIsInstantiated) {
            throw new Error('PathService is already instantiated.');
        }
        pathServiceIsInstantiated = true;
        const base = window.__CONFORT_BASE__;
        this.path = base ? `${String(base).replace(/\/$/, '')}/` : `${window.location.origin}/`;
    }
}
