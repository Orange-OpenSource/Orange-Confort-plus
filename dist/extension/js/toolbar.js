/*
 * orange-confort-plus - version 5.5.1 - 22/12/2026
 * Enhance user experience on web sites
 * © 2014 - 2026 Orange SA
 */
(function() {
    "use strict";
    var n = window.Document.prototype.createElement, p = window.Document.prototype.createElementNS, aa = window.Document.prototype.importNode, ba = window.Document.prototype.prepend, ca = window.Document.prototype.append, da = window.DocumentFragment.prototype.prepend, ea = window.DocumentFragment.prototype.append, q = window.Node.prototype.cloneNode, r = window.Node.prototype.appendChild, t = window.Node.prototype.insertBefore, u = window.Node.prototype.removeChild, v = window.Node.prototype.replaceChild, w = Object.getOwnPropertyDescriptor(window.Node.prototype, "textContent"), y = window.Element.prototype.attachShadow, z = Object.getOwnPropertyDescriptor(window.Element.prototype, "innerHTML"), A = window.Element.prototype.getAttribute, B = window.Element.prototype.setAttribute, C = window.Element.prototype.removeAttribute, D = window.Element.prototype.toggleAttribute, E = window.Element.prototype.getAttributeNS, F = window.Element.prototype.setAttributeNS, G = window.Element.prototype.removeAttributeNS, H = window.Element.prototype.insertAdjacentElement, fa = window.Element.prototype.insertAdjacentHTML, ha = window.Element.prototype.prepend, ia = window.Element.prototype.append, ja = window.Element.prototype.before, ka = window.Element.prototype.after, la = window.Element.prototype.replaceWith, ma = window.Element.prototype.remove, na = window.HTMLElement, I = Object.getOwnPropertyDescriptor(window.HTMLElement.prototype, "innerHTML"), oa = window.HTMLElement.prototype.insertAdjacentElement, pa = window.HTMLElement.prototype.insertAdjacentHTML;
    var qa = new Set;
    "annotation-xml color-profile font-face font-face-src font-face-uri font-face-format font-face-name missing-glyph".split(" ").forEach((function(a) {
        return qa.add(a);
    }));
    function ra(a) {
        var b = qa.has(a);
        a = /^[a-z][.0-9_a-z]*-[-.0-9_a-z]*$/.test(a);
        return !b && a;
    }
    var sa = document.contains ? document.contains.bind(document) : document.documentElement.contains.bind(document.documentElement);
    function J(a) {
        var b = a.isConnected;
        if (void 0 !== b) return b;
        if (sa(a)) return !0;
        for (;a && !(a.__CE_isImportDocument || a instanceof Document); ) a = a.parentNode || (window.ShadowRoot && a instanceof ShadowRoot ? a.host : void 0);
        return !(!a || !(a.__CE_isImportDocument || a instanceof Document));
    }
    function K(a) {
        var b = a.children;
        if (b) return Array.prototype.slice.call(b);
        b = [];
        for (a = a.firstChild; a; a = a.nextSibling) a.nodeType === Node.ELEMENT_NODE && b.push(a);
        return b;
    }
    function L(a, b) {
        for (;b && b !== a && !b.nextSibling; ) b = b.parentNode;
        return b && b !== a ? b.nextSibling : null;
    }
    function M(a, b, d) {
        for (var f = a; f; ) {
            if (f.nodeType === Node.ELEMENT_NODE) {
                var c = f;
                b(c);
                var e = c.localName;
                if ("link" === e && "import" === c.getAttribute("rel")) {
                    f = c.import;
                    void 0 === d && (d = new Set);
                    if (f instanceof Node && !d.has(f)) for (d.add(f), f = f.firstChild; f; f = f.nextSibling) M(f, b, d);
                    f = L(a, c);
                    continue;
                } else if ("template" === e) {
                    f = L(a, c);
                    continue;
                }
                if (c = c.__CE_shadowRoot) for (c = c.firstChild; c; c = c.nextSibling) M(c, b, d);
            }
            f = f.firstChild ? f.firstChild : L(a, f);
        }
    }
    function N() {
        var a = !(null === O || void 0 === O || !O.noDocumentConstructionObserver), b = !(null === O || void 0 === O || !O.shadyDomFastWalk);
        this.m = [];
        this.g = [];
        this.j = !1;
        this.shadyDomFastWalk = b;
        this.I = !a;
    }
    function P(a, b, d, f) {
        var c = window.ShadyDOM;
        if (a.shadyDomFastWalk && c && c.inUse) {
            if (b.nodeType === Node.ELEMENT_NODE && d(b), b.querySelectorAll) for (a = c.nativeMethods.querySelectorAll.call(b, "*"), 
            b = 0; b < a.length; b++) d(a[b]);
        } else M(b, d, f);
    }
    function ta(a, b) {
        a.j = !0;
        a.m.push(b);
    }
    function ua(a, b) {
        a.j = !0;
        a.g.push(b);
    }
    function Q(a, b) {
        a.j && P(a, b, (function(d) {
            return R(a, d);
        }));
    }
    function R(a, b) {
        if (a.j && !b.__CE_patched) {
            b.__CE_patched = !0;
            for (var d = 0; d < a.m.length; d++) a.m[d](b);
            for (d = 0; d < a.g.length; d++) a.g[d](b);
        }
    }
    function S(a, b) {
        var d = [];
        P(a, b, (function(c) {
            return d.push(c);
        }));
        for (b = 0; b < d.length; b++) {
            var f = d[b];
            1 === f.__CE_state ? a.connectedCallback(f) : T(a, f);
        }
    }
    function U(a, b) {
        var d = [];
        P(a, b, (function(c) {
            return d.push(c);
        }));
        for (b = 0; b < d.length; b++) {
            var f = d[b];
            1 === f.__CE_state && a.disconnectedCallback(f);
        }
    }
    function V(a, b, d) {
        d = void 0 === d ? {} : d;
        var f = d.J, c = d.upgrade || function(g) {
            return T(a, g);
        }, e = [];
        P(a, b, (function(g) {
            a.j && R(a, g);
            if ("link" === g.localName && "import" === g.getAttribute("rel")) {
                var h = g.import;
                h instanceof Node && (h.__CE_isImportDocument = !0, h.__CE_registry = document.__CE_registry);
                h && "complete" === h.readyState ? h.__CE_documentLoadHandled = !0 : g.addEventListener("load", (function() {
                    var k = g.import;
                    if (!k.__CE_documentLoadHandled) {
                        k.__CE_documentLoadHandled = !0;
                        var l = new Set;
                        f && (f.forEach((function(m) {
                            return l.add(m);
                        })), l.delete(k));
                        V(a, k, {
                            J: l,
                            upgrade: c
                        });
                    }
                }));
            } else e.push(g);
        }), f);
        for (b = 0; b < e.length; b++) c(e[b]);
    }
    function T(a, b) {
        try {
            var d = b.ownerDocument, f = d.__CE_registry;
            var c = f && (d.defaultView || d.__CE_isImportDocument) ? W(f, b.localName) : void 0;
            if (c && void 0 === b.__CE_state) {
                c.constructionStack.push(b);
                try {
                    try {
                        if (new c.constructorFunction !== b) throw Error("The custom element constructor did not produce the element being upgraded.");
                    } finally {
                        c.constructionStack.pop();
                    }
                } catch (k) {
                    throw b.__CE_state = 2, k;
                }
                b.__CE_state = 1;
                b.__CE_definition = c;
                if (c.attributeChangedCallback && b.hasAttributes()) {
                    var e = c.observedAttributes;
                    for (c = 0; c < e.length; c++) {
                        var g = e[c], h = b.getAttribute(g);
                        null !== h && a.attributeChangedCallback(b, g, null, h, null);
                    }
                }
                J(b) && a.connectedCallback(b);
            }
        } catch (k) {
            X(k);
        }
    }
    N.prototype.connectedCallback = function(a) {
        var b = a.__CE_definition;
        if (b.connectedCallback) try {
            b.connectedCallback.call(a);
        } catch (d) {
            X(d);
        }
    };
    N.prototype.disconnectedCallback = function(a) {
        var b = a.__CE_definition;
        if (b.disconnectedCallback) try {
            b.disconnectedCallback.call(a);
        } catch (d) {
            X(d);
        }
    };
    N.prototype.attributeChangedCallback = function(a, b, d, f, c) {
        var e = a.__CE_definition;
        if (e.attributeChangedCallback && -1 < e.observedAttributes.indexOf(b)) try {
            e.attributeChangedCallback.call(a, b, d, f, c);
        } catch (g) {
            X(g);
        }
    };
    function va(a, b, d, f) {
        var c = b.__CE_registry;
        if (c && (null === f || "http://www.w3.org/1999/xhtml" === f) && (c = W(c, d))) try {
            var e = new c.constructorFunction;
            if (void 0 === e.__CE_state || void 0 === e.__CE_definition) throw Error("Failed to construct '" + d + "': The returned value was not constructed with the HTMLElement constructor.");
            if ("http://www.w3.org/1999/xhtml" !== e.namespaceURI) throw Error("Failed to construct '" + d + "': The constructed element's namespace must be the HTML namespace.");
            if (e.hasAttributes()) throw Error("Failed to construct '" + d + "': The constructed element must not have any attributes.");
            if (null !== e.firstChild) throw Error("Failed to construct '" + d + "': The constructed element must not have any children.");
            if (null !== e.parentNode) throw Error("Failed to construct '" + d + "': The constructed element must not have a parent node.");
            if (e.ownerDocument !== b) throw Error("Failed to construct '" + d + "': The constructed element's owner document is incorrect.");
            if (e.localName !== d) throw Error("Failed to construct '" + d + "': The constructed element's local name is incorrect.");
            return e;
        } catch (g) {
            return X(g), b = null === f ? n.call(b, d) : p.call(b, f, d), Object.setPrototypeOf(b, HTMLUnknownElement.prototype), 
            b.__CE_state = 2, b.__CE_definition = void 0, R(a, b), b;
        }
        b = null === f ? n.call(b, d) : p.call(b, f, d);
        R(a, b);
        return b;
    }
    function X(a) {
        var b = "", d = "", f = 0, c = 0;
        a instanceof Error ? (b = a.message, d = a.sourceURL || a.fileName || "", f = a.line || a.lineNumber || 0, 
        c = a.column || a.columnNumber || 0) : b = "Uncaught " + String(a);
        var e = void 0;
        void 0 === ErrorEvent.prototype.initErrorEvent ? e = new ErrorEvent("error", {
            cancelable: !0,
            message: b,
            filename: d,
            lineno: f,
            colno: c,
            error: a
        }) : (e = document.createEvent("ErrorEvent"), e.initErrorEvent("error", !1, !0, b, d, f), 
        e.preventDefault = function() {
            Object.defineProperty(this, "defaultPrevented", {
                configurable: !0,
                get: function() {
                    return !0;
                }
            });
        });
        void 0 === e.error && Object.defineProperty(e, "error", {
            configurable: !0,
            enumerable: !0,
            get: function() {
                return a;
            }
        });
        window.dispatchEvent(e);
        e.defaultPrevented || console.error(a);
    }
    function wa() {
        var a = this;
        this.g = void 0;
        this.F = new Promise((function(b) {
            a.l = b;
        }));
    }
    wa.prototype.resolve = function(a) {
        if (this.g) throw Error("Already resolved.");
        this.g = a;
        this.l(a);
    };
    function xa(a) {
        var b = document;
        this.l = void 0;
        this.h = a;
        this.g = b;
        V(this.h, this.g);
        "loading" === this.g.readyState && (this.l = new MutationObserver(this.G.bind(this)), 
        this.l.observe(this.g, {
            childList: !0,
            subtree: !0
        }));
    }
    function ya(a) {
        a.l && a.l.disconnect();
    }
    xa.prototype.G = function(a) {
        var b = this.g.readyState;
        "interactive" !== b && "complete" !== b || ya(this);
        for (b = 0; b < a.length; b++) for (var d = a[b].addedNodes, f = 0; f < d.length; f++) V(this.h, d[f]);
    };
    function Y(a) {
        this.s = new Map;
        this.u = new Map;
        this.C = new Map;
        this.A = !1;
        this.B = new Map;
        this.o = function(b) {
            return b();
        };
        this.i = !1;
        this.v = [];
        this.h = a;
        this.D = a.I ? new xa(a) : void 0;
    }
    Y.prototype.H = function(a, b) {
        var d = this;
        if (!(b instanceof Function)) throw new TypeError("Custom element constructor getters must be functions.");
        za(this, a);
        this.s.set(a, b);
        this.v.push(a);
        this.i || (this.i = !0, this.o((function() {
            return Aa(d);
        })));
    };
    Y.prototype.define = function(a, b) {
        var d = this;
        if (!(b instanceof Function)) throw new TypeError("Custom element constructors must be functions.");
        za(this, a);
        Ba(this, a, b);
        this.v.push(a);
        this.i || (this.i = !0, this.o((function() {
            return Aa(d);
        })));
    };
    function za(a, b) {
        if (!ra(b)) throw new SyntaxError("The element name '" + b + "' is not valid.");
        if (W(a, b)) throw Error("A custom element with name '" + (b + "' has already been defined."));
        if (a.A) throw Error("A custom element is already being defined.");
    }
    function Ba(a, b, d) {
        a.A = !0;
        var f;
        try {
            var c = d.prototype;
            if (!(c instanceof Object)) throw new TypeError("The custom element constructor's prototype is not an object.");
            var e = function(m) {
                var x = c[m];
                if (void 0 !== x && !(x instanceof Function)) throw Error("The '" + m + "' callback must be a function.");
                return x;
            };
            var g = e("connectedCallback");
            var h = e("disconnectedCallback");
            var k = e("adoptedCallback");
            var l = (f = e("attributeChangedCallback")) && d.observedAttributes || [];
        } catch (m) {
            throw m;
        } finally {
            a.A = !1;
        }
        d = {
            localName: b,
            constructorFunction: d,
            connectedCallback: g,
            disconnectedCallback: h,
            adoptedCallback: k,
            attributeChangedCallback: f,
            observedAttributes: l,
            constructionStack: []
        };
        a.u.set(b, d);
        a.C.set(d.constructorFunction, d);
        return d;
    }
    Y.prototype.upgrade = function(a) {
        V(this.h, a);
    };
    function Aa(a) {
        if (!1 !== a.i) {
            a.i = !1;
            for (var b = [], d = a.v, f = new Map, c = 0; c < d.length; c++) f.set(d[c], []);
            V(a.h, document, {
                upgrade: function(k) {
                    if (void 0 === k.__CE_state) {
                        var l = k.localName, m = f.get(l);
                        m ? m.push(k) : a.u.has(l) && b.push(k);
                    }
                }
            });
            for (c = 0; c < b.length; c++) T(a.h, b[c]);
            for (c = 0; c < d.length; c++) {
                for (var e = d[c], g = f.get(e), h = 0; h < g.length; h++) T(a.h, g[h]);
                (e = a.B.get(e)) && e.resolve(void 0);
            }
            d.length = 0;
        }
    }
    Y.prototype.get = function(a) {
        if (a = W(this, a)) return a.constructorFunction;
    };
    Y.prototype.whenDefined = function(a) {
        if (!ra(a)) return Promise.reject(new SyntaxError("'" + a + "' is not a valid custom element name."));
        var b = this.B.get(a);
        if (b) return b.F;
        b = new wa;
        this.B.set(a, b);
        var d = this.u.has(a) || this.s.has(a);
        a = -1 === this.v.indexOf(a);
        d && a && b.resolve(void 0);
        return b.F;
    };
    Y.prototype.polyfillWrapFlushCallback = function(a) {
        this.D && ya(this.D);
        var b = this.o;
        this.o = function(d) {
            return a((function() {
                return b(d);
            }));
        };
    };
    function W(a, b) {
        var d = a.u.get(b);
        if (d) return d;
        if (d = a.s.get(b)) {
            a.s.delete(b);
            try {
                return Ba(a, b, d());
            } catch (f) {
                X(f);
            }
        }
    }
    Y.prototype.define = Y.prototype.define;
    Y.prototype.upgrade = Y.prototype.upgrade;
    Y.prototype.get = Y.prototype.get;
    Y.prototype.whenDefined = Y.prototype.whenDefined;
    Y.prototype.polyfillDefineLazy = Y.prototype.H;
    Y.prototype.polyfillWrapFlushCallback = Y.prototype.polyfillWrapFlushCallback;
    function Z(a, b, d) {
        function f(c) {
            return function(e) {
                for (var g = [], h = 0; h < arguments.length; ++h) g[h] = arguments[h];
                h = [];
                for (var k = [], l = 0; l < g.length; l++) {
                    var m = g[l];
                    m instanceof Element && J(m) && k.push(m);
                    if (m instanceof DocumentFragment) for (m = m.firstChild; m; m = m.nextSibling) h.push(m); else h.push(m);
                }
                c.apply(this, g);
                for (g = 0; g < k.length; g++) U(a, k[g]);
                if (J(this)) for (g = 0; g < h.length; g++) k = h[g], k instanceof Element && S(a, k);
            };
        }
        void 0 !== d.prepend && (b.prepend = f(d.prepend));
        void 0 !== d.append && (b.append = f(d.append));
    }
    function Ca(a) {
        Document.prototype.createElement = function(b) {
            return va(a, this, b, null);
        };
        Document.prototype.importNode = function(b, d) {
            b = aa.call(this, b, !!d);
            this.__CE_registry ? V(a, b) : Q(a, b);
            return b;
        };
        Document.prototype.createElementNS = function(b, d) {
            return va(a, this, d, b);
        };
        Z(a, Document.prototype, {
            prepend: ba,
            append: ca
        });
    }
    function Da(a) {
        function b(f) {
            return function(c) {
                for (var e = [], g = 0; g < arguments.length; ++g) e[g] = arguments[g];
                g = [];
                for (var h = [], k = 0; k < e.length; k++) {
                    var l = e[k];
                    l instanceof Element && J(l) && h.push(l);
                    if (l instanceof DocumentFragment) for (l = l.firstChild; l; l = l.nextSibling) g.push(l); else g.push(l);
                }
                f.apply(this, e);
                for (e = 0; e < h.length; e++) U(a, h[e]);
                if (J(this)) for (e = 0; e < g.length; e++) h = g[e], h instanceof Element && S(a, h);
            };
        }
        var d = Element.prototype;
        void 0 !== ja && (d.before = b(ja));
        void 0 !== ka && (d.after = b(ka));
        void 0 !== la && (d.replaceWith = function(f) {
            for (var c = [], e = 0; e < arguments.length; ++e) c[e] = arguments[e];
            e = [];
            for (var g = [], h = 0; h < c.length; h++) {
                var k = c[h];
                k instanceof Element && J(k) && g.push(k);
                if (k instanceof DocumentFragment) for (k = k.firstChild; k; k = k.nextSibling) e.push(k); else e.push(k);
            }
            h = J(this);
            la.apply(this, c);
            for (c = 0; c < g.length; c++) U(a, g[c]);
            if (h) for (U(a, this), c = 0; c < e.length; c++) g = e[c], g instanceof Element && S(a, g);
        });
        void 0 !== ma && (d.remove = function() {
            var f = J(this);
            ma.call(this);
            f && U(a, this);
        });
    }
    function Ea(a) {
        function b(c, e) {
            Object.defineProperty(c, "innerHTML", {
                enumerable: e.enumerable,
                configurable: !0,
                get: e.get,
                set: function(g) {
                    var h = this, k = void 0;
                    J(this) && (k = [], P(a, this, (function(x) {
                        x !== h && k.push(x);
                    })));
                    e.set.call(this, g);
                    if (k) for (var l = 0; l < k.length; l++) {
                        var m = k[l];
                        1 === m.__CE_state && a.disconnectedCallback(m);
                    }
                    this.ownerDocument.__CE_registry ? V(a, this) : Q(a, this);
                    return g;
                }
            });
        }
        function d(c, e) {
            c.insertAdjacentElement = function(g, h) {
                var k = J(h);
                g = e.call(this, g, h);
                k && U(a, h);
                J(g) && S(a, h);
                return g;
            };
        }
        function f(c, e) {
            function g(h, k) {
                for (var l = []; h !== k; h = h.nextSibling) l.push(h);
                for (k = 0; k < l.length; k++) V(a, l[k]);
            }
            c.insertAdjacentHTML = function(h, k) {
                h = h.toLowerCase();
                if ("beforebegin" === h) {
                    var l = this.previousSibling;
                    e.call(this, h, k);
                    g(l || this.parentNode.firstChild, this);
                } else if ("afterbegin" === h) l = this.firstChild, e.call(this, h, k), g(this.firstChild, l); else if ("beforeend" === h) l = this.lastChild, 
                e.call(this, h, k), g(l || this.firstChild, null); else if ("afterend" === h) l = this.nextSibling, 
                e.call(this, h, k), g(this.nextSibling, l); else throw new SyntaxError("The value provided (" + String(h) + ") is not one of 'beforebegin', 'afterbegin', 'beforeend', or 'afterend'.");
            };
        }
        y && (Element.prototype.attachShadow = function(c) {
            c = y.call(this, c);
            if (a.j && !c.__CE_patched) {
                c.__CE_patched = !0;
                for (var e = 0; e < a.m.length; e++) a.m[e](c);
            }
            return this.__CE_shadowRoot = c;
        });
        z && z.get ? b(Element.prototype, z) : I && I.get ? b(HTMLElement.prototype, I) : ua(a, (function(c) {
            b(c, {
                enumerable: !0,
                configurable: !0,
                get: function() {
                    return q.call(this, !0).innerHTML;
                },
                set: function(e) {
                    var g = "template" === this.localName, h = g ? this.content : this, k = p.call(document, this.namespaceURI, this.localName);
                    for (k.innerHTML = e; 0 < h.childNodes.length; ) u.call(h, h.childNodes[0]);
                    for (e = g ? k.content : k; 0 < e.childNodes.length; ) r.call(h, e.childNodes[0]);
                }
            });
        }));
        Element.prototype.setAttribute = function(c, e) {
            if (1 !== this.__CE_state) return B.call(this, c, e);
            var g = A.call(this, c);
            B.call(this, c, e);
            e = A.call(this, c);
            a.attributeChangedCallback(this, c, g, e, null);
        };
        Element.prototype.setAttributeNS = function(c, e, g) {
            if (1 !== this.__CE_state) return F.call(this, c, e, g);
            var h = E.call(this, c, e);
            F.call(this, c, e, g);
            g = E.call(this, c, e);
            a.attributeChangedCallback(this, e, h, g, c);
        };
        Element.prototype.removeAttribute = function(c) {
            if (1 !== this.__CE_state) return C.call(this, c);
            var e = A.call(this, c);
            C.call(this, c);
            null !== e && a.attributeChangedCallback(this, c, e, null, null);
        };
        D && (Element.prototype.toggleAttribute = function(c, e) {
            if (1 !== this.__CE_state) return D.call(this, c, e);
            var g = A.call(this, c), h = null !== g;
            e = D.call(this, c, e);
            h !== e && a.attributeChangedCallback(this, c, g, e ? "" : null, null);
            return e;
        });
        Element.prototype.removeAttributeNS = function(c, e) {
            if (1 !== this.__CE_state) return G.call(this, c, e);
            var g = E.call(this, c, e);
            G.call(this, c, e);
            var h = E.call(this, c, e);
            g !== h && a.attributeChangedCallback(this, e, g, h, c);
        };
        oa ? d(HTMLElement.prototype, oa) : H && d(Element.prototype, H);
        pa ? f(HTMLElement.prototype, pa) : fa && f(Element.prototype, fa);
        Z(a, Element.prototype, {
            prepend: ha,
            append: ia
        });
        Da(a);
    }
    var Fa = {};
    function Ga(a) {
        function b() {
            var d = this.constructor;
            var f = document.__CE_registry.C.get(d);
            if (!f) throw Error("Failed to construct a custom element: The constructor was not registered with `customElements`.");
            var c = f.constructionStack;
            if (0 === c.length) return c = n.call(document, f.localName), Object.setPrototypeOf(c, d.prototype), 
            c.__CE_state = 1, c.__CE_definition = f, R(a, c), c;
            var e = c.length - 1, g = c[e];
            if (g === Fa) throw Error("Failed to construct '" + f.localName + "': This element was already constructed.");
            c[e] = Fa;
            Object.setPrototypeOf(g, d.prototype);
            R(a, g);
            return g;
        }
        b.prototype = na.prototype;
        Object.defineProperty(HTMLElement.prototype, "constructor", {
            writable: !0,
            configurable: !0,
            enumerable: !1,
            value: b
        });
        window.HTMLElement = b;
    }
    function Ha(a) {
        function b(d, f) {
            Object.defineProperty(d, "textContent", {
                enumerable: f.enumerable,
                configurable: !0,
                get: f.get,
                set: function(c) {
                    if (this.nodeType === Node.TEXT_NODE) f.set.call(this, c); else {
                        var e = void 0;
                        if (this.firstChild) {
                            var g = this.childNodes, h = g.length;
                            if (0 < h && J(this)) {
                                e = Array(h);
                                for (var k = 0; k < h; k++) e[k] = g[k];
                            }
                        }
                        f.set.call(this, c);
                        if (e) for (c = 0; c < e.length; c++) U(a, e[c]);
                    }
                }
            });
        }
        Node.prototype.insertBefore = function(d, f) {
            if (d instanceof DocumentFragment) {
                var c = K(d);
                d = t.call(this, d, f);
                if (J(this)) for (f = 0; f < c.length; f++) S(a, c[f]);
                return d;
            }
            c = d instanceof Element && J(d);
            f = t.call(this, d, f);
            c && U(a, d);
            J(this) && S(a, d);
            return f;
        };
        Node.prototype.appendChild = function(d) {
            if (d instanceof DocumentFragment) {
                var f = K(d);
                d = r.call(this, d);
                if (J(this)) for (var c = 0; c < f.length; c++) S(a, f[c]);
                return d;
            }
            f = d instanceof Element && J(d);
            c = r.call(this, d);
            f && U(a, d);
            J(this) && S(a, d);
            return c;
        };
        Node.prototype.cloneNode = function(d) {
            d = q.call(this, !!d);
            this.ownerDocument.__CE_registry ? V(a, d) : Q(a, d);
            return d;
        };
        Node.prototype.removeChild = function(d) {
            var f = d instanceof Element && J(d), c = u.call(this, d);
            f && U(a, d);
            return c;
        };
        Node.prototype.replaceChild = function(d, f) {
            if (d instanceof DocumentFragment) {
                var c = K(d);
                d = v.call(this, d, f);
                if (J(this)) for (U(a, f), f = 0; f < c.length; f++) S(a, c[f]);
                return d;
            }
            c = d instanceof Element && J(d);
            var e = v.call(this, d, f), g = J(this);
            g && U(a, f);
            c && U(a, d);
            g && S(a, d);
            return e;
        };
        w && w.get ? b(Node.prototype, w) : ta(a, (function(d) {
            b(d, {
                enumerable: !0,
                configurable: !0,
                get: function() {
                    for (var f = [], c = this.firstChild; c; c = c.nextSibling) c.nodeType !== Node.COMMENT_NODE && f.push(c.textContent);
                    return f.join("");
                },
                set: function(f) {
                    for (;this.firstChild; ) u.call(this, this.firstChild);
                    null != f && "" !== f && r.call(this, document.createTextNode(f));
                }
            });
        }));
    }
    var O = window.customElements;
    function Ia() {
        var a = new N;
        Ga(a);
        Ca(a);
        Z(a, DocumentFragment.prototype, {
            prepend: da,
            append: ea
        });
        Ha(a);
        Ea(a);
        window.CustomElementRegistry = Y;
        a = new Y(a);
        document.__CE_registry = a;
        Object.defineProperty(window, "customElements", {
            configurable: !0,
            enumerable: !0,
            value: a
        });
    }
    O && !O.forcePolyfill && "function" == typeof O.define && "function" == typeof O.get || Ia();
    window.__CE_installPolyfill = Ia;
}).call(self);

function Readability(doc, options) {
    if (options && options.documentElement) {
        doc = options;
        options = arguments[2];
    } else if (!doc || !doc.documentElement) {
        throw new Error("First argument to Readability constructor should be a document object.");
    }
    options = options || {};
    this._doc = doc;
    this._docJSDOMParser = this._doc.firstChild.__JSDOMParser__;
    this._articleTitle = null;
    this._articleByline = null;
    this._articleDir = null;
    this._articleSiteName = null;
    this._attempts = [];
    this._metadata = {};
    this._debug = !!options.debug;
    this._maxElemsToParse = options.maxElemsToParse || this.DEFAULT_MAX_ELEMS_TO_PARSE;
    this._nbTopCandidates = options.nbTopCandidates || this.DEFAULT_N_TOP_CANDIDATES;
    this._charThreshold = options.charThreshold || this.DEFAULT_CHAR_THRESHOLD;
    this._classesToPreserve = this.CLASSES_TO_PRESERVE.concat(options.classesToPreserve || []);
    this._keepClasses = !!options.keepClasses;
    this._serializer = options.serializer || function(el) {
        return el.innerHTML;
    };
    this._disableJSONLD = !!options.disableJSONLD;
    this._allowedVideoRegex = options.allowedVideoRegex || this.REGEXPS.videos;
    this._linkDensityModifier = options.linkDensityModifier || 0;
    this._flags = this.FLAG_STRIP_UNLIKELYS | this.FLAG_WEIGHT_CLASSES | this.FLAG_CLEAN_CONDITIONALLY;
    if (this._debug) {
        let logNode = function(node) {
            if (node.nodeType == node.TEXT_NODE) {
                return `${node.nodeName} ("${node.textContent}")`;
            }
            let attrPairs = Array.from(node.attributes || [], (function(attr) {
                return `${attr.name}="${attr.value}"`;
            })).join(" ");
            return `<${node.localName} ${attrPairs}>`;
        };
        this.log = function() {
            if (typeof console !== "undefined") {
                let args = Array.from(arguments, (arg => {
                    if (arg && arg.nodeType == this.ELEMENT_NODE) {
                        return logNode(arg);
                    }
                    return arg;
                }));
                args.unshift("Reader: (Readability)");
                console.log(...args);
            } else if (typeof dump !== "undefined") {
                var msg = Array.prototype.map.call(arguments, (function(x) {
                    return x && x.nodeName ? logNode(x) : x;
                })).join(" ");
                dump("Reader: (Readability) " + msg + "\n");
            }
        };
    } else {
        this.log = function() {};
    }
}

Readability.prototype = {
    FLAG_STRIP_UNLIKELYS: 1,
    FLAG_WEIGHT_CLASSES: 2,
    FLAG_CLEAN_CONDITIONALLY: 4,
    ELEMENT_NODE: 1,
    TEXT_NODE: 3,
    DEFAULT_MAX_ELEMS_TO_PARSE: 0,
    DEFAULT_N_TOP_CANDIDATES: 5,
    DEFAULT_TAGS_TO_SCORE: "section,h2,h3,h4,h5,h6,p,td,pre".toUpperCase().split(","),
    DEFAULT_CHAR_THRESHOLD: 500,
    REGEXPS: {
        unlikelyCandidates: /-ad-|ai2html|banner|breadcrumbs|combx|comment|community|cover-wrap|disqus|extra|footer|gdpr|header|legends|menu|related|remark|replies|rss|shoutbox|sidebar|skyscraper|social|sponsor|supplemental|ad-break|agegate|pagination|pager|popup|yom-remote/i,
        okMaybeItsACandidate: /and|article|body|column|content|main|shadow/i,
        positive: /article|body|content|entry|hentry|h-entry|main|page|pagination|post|text|blog|story/i,
        negative: /-ad-|hidden|^hid$| hid$| hid |^hid |banner|combx|comment|com-|contact|footer|gdpr|masthead|media|meta|outbrain|promo|related|scroll|share|shoutbox|sidebar|skyscraper|sponsor|shopping|tags|widget/i,
        extraneous: /print|archive|comment|discuss|e[\-]?mail|share|reply|all|login|sign|single|utility/i,
        byline: /byline|author|dateline|writtenby|p-author/i,
        replaceFonts: /<(\/?)font[^>]*>/gi,
        normalize: /\s{2,}/g,
        videos: /\/\/(www\.)?((dailymotion|youtube|youtube-nocookie|player\.vimeo|v\.qq)\.com|(archive|upload\.wikimedia)\.org|player\.twitch\.tv)/i,
        shareElements: /(\b|_)(share|sharedaddy)(\b|_)/i,
        nextLink: /(next|weiter|continue|>([^\|]|$)|»([^\|]|$))/i,
        prevLink: /(prev|earl|old|new|<|«)/i,
        tokenize: /\W+/g,
        whitespace: /^\s*$/,
        hasContent: /\S$/,
        hashUrl: /^#.+/,
        srcsetUrl: /(\S+)(\s+[\d.]+[xw])?(\s*(?:,|$))/g,
        b64DataUrl: /^data:\s*([^\s;,]+)\s*;\s*base64\s*,/i,
        commas: /\u002C|\u060C|\uFE50|\uFE10|\uFE11|\u2E41|\u2E34|\u2E32|\uFF0C/g,
        jsonLdArticleTypes: /^Article|AdvertiserContentArticle|NewsArticle|AnalysisNewsArticle|AskPublicNewsArticle|BackgroundNewsArticle|OpinionNewsArticle|ReportageNewsArticle|ReviewNewsArticle|Report|SatiricalArticle|ScholarlyArticle|MedicalScholarlyArticle|SocialMediaPosting|BlogPosting|LiveBlogPosting|DiscussionForumPosting|TechArticle|APIReference$/,
        adWords: /^(ad(vertising|vertisement)?|pub(licité)?|werb(ung)?|广告|Реклама|Anuncio)$/iu,
        loadingWords: /^((loading|正在加载|Загрузка|chargement|cargando)(…|\.\.\.)?)$/iu
    },
    UNLIKELY_ROLES: [ "menu", "menubar", "complementary", "navigation", "alert", "alertdialog", "dialog" ],
    DIV_TO_P_ELEMS: new Set([ "BLOCKQUOTE", "DL", "DIV", "IMG", "OL", "P", "PRE", "TABLE", "UL" ]),
    ALTER_TO_DIV_EXCEPTIONS: [ "DIV", "ARTICLE", "SECTION", "P", "OL", "UL" ],
    PRESENTATIONAL_ATTRIBUTES: [ "align", "background", "bgcolor", "border", "cellpadding", "cellspacing", "frame", "hspace", "rules", "style", "valign", "vspace" ],
    DEPRECATED_SIZE_ATTRIBUTE_ELEMS: [ "TABLE", "TH", "TD", "HR", "PRE" ],
    PHRASING_ELEMS: [ "ABBR", "AUDIO", "B", "BDO", "BR", "BUTTON", "CITE", "CODE", "DATA", "DATALIST", "DFN", "EM", "EMBED", "I", "IMG", "INPUT", "KBD", "LABEL", "MARK", "MATH", "METER", "NOSCRIPT", "OBJECT", "OUTPUT", "PROGRESS", "Q", "RUBY", "SAMP", "SCRIPT", "SELECT", "SMALL", "SPAN", "STRONG", "SUB", "SUP", "TEXTAREA", "TIME", "VAR", "WBR" ],
    CLASSES_TO_PRESERVE: [ "page" ],
    HTML_ESCAPE_MAP: {
        lt: "<",
        gt: ">",
        amp: "&",
        quot: '"',
        apos: "'"
    },
    _postProcessContent(articleContent) {
        this._fixRelativeUris(articleContent);
        this._simplifyNestedElements(articleContent);
        if (!this._keepClasses) {
            this._cleanClasses(articleContent);
        }
    },
    _removeNodes(nodeList, filterFn) {
        if (this._docJSDOMParser && nodeList._isLiveNodeList) {
            throw new Error("Do not pass live node lists to _removeNodes");
        }
        for (var i = nodeList.length - 1; i >= 0; i--) {
            var node = nodeList[i];
            var parentNode = node.parentNode;
            if (parentNode) {
                if (!filterFn || filterFn.call(this, node, i, nodeList)) {
                    parentNode.removeChild(node);
                }
            }
        }
    },
    _replaceNodeTags(nodeList, newTagName) {
        if (this._docJSDOMParser && nodeList._isLiveNodeList) {
            throw new Error("Do not pass live node lists to _replaceNodeTags");
        }
        for (const node of nodeList) {
            this._setNodeTag(node, newTagName);
        }
    },
    _forEachNode(nodeList, fn) {
        Array.prototype.forEach.call(nodeList, fn, this);
    },
    _findNode(nodeList, fn) {
        return Array.prototype.find.call(nodeList, fn, this);
    },
    _someNode(nodeList, fn) {
        return Array.prototype.some.call(nodeList, fn, this);
    },
    _everyNode(nodeList, fn) {
        return Array.prototype.every.call(nodeList, fn, this);
    },
    _getAllNodesWithTag(node, tagNames) {
        if (node.querySelectorAll) {
            return node.querySelectorAll(tagNames.join(","));
        }
        return [].concat.apply([], tagNames.map((function(tag) {
            var collection = node.getElementsByTagName(tag);
            return Array.isArray(collection) ? collection : Array.from(collection);
        })));
    },
    _cleanClasses(node) {
        var classesToPreserve = this._classesToPreserve;
        var className = (node.getAttribute("class") || "").split(/\s+/).filter((cls => classesToPreserve.includes(cls))).join(" ");
        if (className) {
            node.setAttribute("class", className);
        } else {
            node.removeAttribute("class");
        }
        for (node = node.firstElementChild; node; node = node.nextElementSibling) {
            this._cleanClasses(node);
        }
    },
    _isUrl(str) {
        try {
            new URL(str);
            return true;
        } catch {
            return false;
        }
    },
    _fixRelativeUris(articleContent) {
        var baseURI = this._doc.baseURI;
        var documentURI = this._doc.documentURI;
        function toAbsoluteURI(uri) {
            if (baseURI == documentURI && uri.charAt(0) == "#") {
                return uri;
            }
            try {
                return new URL(uri, baseURI).href;
            } catch (ex) {}
            return uri;
        }
        var links = this._getAllNodesWithTag(articleContent, [ "a" ]);
        this._forEachNode(links, (function(link) {
            var href = link.getAttribute("href");
            if (href) {
                if (href.indexOf("javascript:") === 0) {
                    if (link.childNodes.length === 1 && link.childNodes[0].nodeType === this.TEXT_NODE) {
                        var text = this._doc.createTextNode(link.textContent);
                        link.parentNode.replaceChild(text, link);
                    } else {
                        var container = this._doc.createElement("span");
                        while (link.firstChild) {
                            container.appendChild(link.firstChild);
                        }
                        link.parentNode.replaceChild(container, link);
                    }
                } else {
                    link.setAttribute("href", toAbsoluteURI(href));
                }
            }
        }));
        var medias = this._getAllNodesWithTag(articleContent, [ "img", "picture", "figure", "video", "audio", "source" ]);
        this._forEachNode(medias, (function(media) {
            var src = media.getAttribute("src");
            var poster = media.getAttribute("poster");
            var srcset = media.getAttribute("srcset");
            if (src) {
                media.setAttribute("src", toAbsoluteURI(src));
            }
            if (poster) {
                media.setAttribute("poster", toAbsoluteURI(poster));
            }
            if (srcset) {
                var newSrcset = srcset.replace(this.REGEXPS.srcsetUrl, (function(_, p1, p2, p3) {
                    return toAbsoluteURI(p1) + (p2 || "") + p3;
                }));
                media.setAttribute("srcset", newSrcset);
            }
        }));
    },
    _simplifyNestedElements(articleContent) {
        var node = articleContent;
        while (node) {
            if (node.parentNode && [ "DIV", "SECTION" ].includes(node.tagName) && !(node.id && node.id.startsWith("readability"))) {
                if (this._isElementWithoutContent(node)) {
                    node = this._removeAndGetNext(node);
                    continue;
                } else if (this._hasSingleTagInsideElement(node, "DIV") || this._hasSingleTagInsideElement(node, "SECTION")) {
                    var child = node.children[0];
                    for (var i = 0; i < node.attributes.length; i++) {
                        child.setAttributeNode(node.attributes[i].cloneNode());
                    }
                    node.parentNode.replaceChild(child, node);
                    node = child;
                    continue;
                }
            }
            node = this._getNextNode(node);
        }
    },
    _getArticleTitle() {
        var doc = this._doc;
        var curTitle = "";
        var origTitle = "";
        try {
            curTitle = origTitle = doc.title.trim();
            if (typeof curTitle !== "string") {
                curTitle = origTitle = this._getInnerText(doc.getElementsByTagName("title")[0]);
            }
        } catch (e) {}
        var titleHadHierarchicalSeparators = false;
        function wordCount(str) {
            return str.split(/\s+/).length;
        }
        if (/ [\|\-\\\/>»] /.test(curTitle)) {
            titleHadHierarchicalSeparators = / [\\\/>»] /.test(curTitle);
            let allSeparators = Array.from(origTitle.matchAll(/ [\|\-\\\/>»] /gi));
            curTitle = origTitle.substring(0, allSeparators.pop().index);
            if (wordCount(curTitle) < 3) {
                curTitle = origTitle.replace(/^[^\|\-\\\/>»]*[\|\-\\\/>»]/gi, "");
            }
        } else if (curTitle.includes(": ")) {
            var headings = this._getAllNodesWithTag(doc, [ "h1", "h2" ]);
            var trimmedTitle = curTitle.trim();
            var match = this._someNode(headings, (function(heading) {
                return heading.textContent.trim() === trimmedTitle;
            }));
            if (!match) {
                curTitle = origTitle.substring(origTitle.lastIndexOf(":") + 1);
                if (wordCount(curTitle) < 3) {
                    curTitle = origTitle.substring(origTitle.indexOf(":") + 1);
                } else if (wordCount(origTitle.substr(0, origTitle.indexOf(":"))) > 5) {
                    curTitle = origTitle;
                }
            }
        } else if (curTitle.length > 150 || curTitle.length < 15) {
            var hOnes = doc.getElementsByTagName("h1");
            if (hOnes.length === 1) {
                curTitle = this._getInnerText(hOnes[0]);
            }
        }
        curTitle = curTitle.trim().replace(this.REGEXPS.normalize, " ");
        var curTitleWordCount = wordCount(curTitle);
        if (curTitleWordCount <= 4 && (!titleHadHierarchicalSeparators || curTitleWordCount != wordCount(origTitle.replace(/[\|\-\\\/>»]+/g, "")) - 1)) {
            curTitle = origTitle;
        }
        return curTitle;
    },
    _prepDocument() {
        var doc = this._doc;
        this._removeNodes(this._getAllNodesWithTag(doc, [ "style" ]));
        if (doc.body) {
            this._replaceBrs(doc.body);
        }
        this._replaceNodeTags(this._getAllNodesWithTag(doc, [ "font" ]), "SPAN");
    },
    _nextNode(node) {
        var next = node;
        while (next && next.nodeType != this.ELEMENT_NODE && this.REGEXPS.whitespace.test(next.textContent)) {
            next = next.nextSibling;
        }
        return next;
    },
    _replaceBrs(elem) {
        this._forEachNode(this._getAllNodesWithTag(elem, [ "br" ]), (function(br) {
            var next = br.nextSibling;
            var replaced = false;
            while ((next = this._nextNode(next)) && next.tagName == "BR") {
                replaced = true;
                var brSibling = next.nextSibling;
                next.remove();
                next = brSibling;
            }
            if (replaced) {
                var p = this._doc.createElement("p");
                br.parentNode.replaceChild(p, br);
                next = p.nextSibling;
                while (next) {
                    if (next.tagName == "BR") {
                        var nextElem = this._nextNode(next.nextSibling);
                        if (nextElem && nextElem.tagName == "BR") {
                            break;
                        }
                    }
                    if (!this._isPhrasingContent(next)) {
                        break;
                    }
                    var sibling = next.nextSibling;
                    p.appendChild(next);
                    next = sibling;
                }
                while (p.lastChild && this._isWhitespace(p.lastChild)) {
                    p.lastChild.remove();
                }
                if (p.parentNode.tagName === "P") {
                    this._setNodeTag(p.parentNode, "DIV");
                }
            }
        }));
    },
    _setNodeTag(node, tag) {
        this.log("_setNodeTag", node, tag);
        if (this._docJSDOMParser) {
            node.localName = tag.toLowerCase();
            node.tagName = tag.toUpperCase();
            return node;
        }
        var replacement = node.ownerDocument.createElement(tag);
        while (node.firstChild) {
            replacement.appendChild(node.firstChild);
        }
        node.parentNode.replaceChild(replacement, node);
        if (node.readability) {
            replacement.readability = node.readability;
        }
        for (var i = 0; i < node.attributes.length; i++) {
            replacement.setAttributeNode(node.attributes[i].cloneNode());
        }
        return replacement;
    },
    _prepArticle(articleContent) {
        this._cleanStyles(articleContent);
        this._markDataTables(articleContent);
        this._fixLazyImages(articleContent);
        this._cleanConditionally(articleContent, "form");
        this._cleanConditionally(articleContent, "fieldset");
        this._clean(articleContent, "object");
        this._clean(articleContent, "embed");
        this._clean(articleContent, "footer");
        this._clean(articleContent, "link");
        this._clean(articleContent, "aside");
        var shareElementThreshold = this.DEFAULT_CHAR_THRESHOLD;
        this._forEachNode(articleContent.children, (function(topCandidate) {
            this._cleanMatchedNodes(topCandidate, (function(node, matchString) {
                return this.REGEXPS.shareElements.test(matchString) && node.textContent.length < shareElementThreshold;
            }));
        }));
        this._clean(articleContent, "iframe");
        this._clean(articleContent, "input");
        this._clean(articleContent, "textarea");
        this._clean(articleContent, "select");
        this._clean(articleContent, "button");
        this._cleanHeaders(articleContent);
        this._cleanConditionally(articleContent, "table");
        this._cleanConditionally(articleContent, "ul");
        this._cleanConditionally(articleContent, "div");
        this._replaceNodeTags(this._getAllNodesWithTag(articleContent, [ "h1" ]), "h2");
        this._removeNodes(this._getAllNodesWithTag(articleContent, [ "p" ]), (function(paragraph) {
            var contentElementCount = this._getAllNodesWithTag(paragraph, [ "img", "embed", "object", "iframe" ]).length;
            return contentElementCount === 0 && !this._getInnerText(paragraph, false);
        }));
        this._forEachNode(this._getAllNodesWithTag(articleContent, [ "br" ]), (function(br) {
            var next = this._nextNode(br.nextSibling);
            if (next && next.tagName == "P") {
                br.remove();
            }
        }));
        this._forEachNode(this._getAllNodesWithTag(articleContent, [ "table" ]), (function(table) {
            var tbody = this._hasSingleTagInsideElement(table, "TBODY") ? table.firstElementChild : table;
            if (this._hasSingleTagInsideElement(tbody, "TR")) {
                var row = tbody.firstElementChild;
                if (this._hasSingleTagInsideElement(row, "TD")) {
                    var cell = row.firstElementChild;
                    cell = this._setNodeTag(cell, this._everyNode(cell.childNodes, this._isPhrasingContent) ? "P" : "DIV");
                    table.parentNode.replaceChild(cell, table);
                }
            }
        }));
    },
    _initializeNode(node) {
        node.readability = {
            contentScore: 0
        };
        switch (node.tagName) {
          case "DIV":
            node.readability.contentScore += 5;
            break;

          case "PRE":
          case "TD":
          case "BLOCKQUOTE":
            node.readability.contentScore += 3;
            break;

          case "ADDRESS":
          case "OL":
          case "UL":
          case "DL":
          case "DD":
          case "DT":
          case "LI":
          case "FORM":
            node.readability.contentScore -= 3;
            break;

          case "H1":
          case "H2":
          case "H3":
          case "H4":
          case "H5":
          case "H6":
          case "TH":
            node.readability.contentScore -= 5;
            break;
        }
        node.readability.contentScore += this._getClassWeight(node);
    },
    _removeAndGetNext(node) {
        var nextNode = this._getNextNode(node, true);
        node.remove();
        return nextNode;
    },
    _getNextNode(node, ignoreSelfAndKids) {
        if (!ignoreSelfAndKids && node.firstElementChild) {
            return node.firstElementChild;
        }
        if (node.nextElementSibling) {
            return node.nextElementSibling;
        }
        do {
            node = node.parentNode;
        } while (node && !node.nextElementSibling);
        return node && node.nextElementSibling;
    },
    _textSimilarity(textA, textB) {
        var tokensA = textA.toLowerCase().split(this.REGEXPS.tokenize).filter(Boolean);
        var tokensB = textB.toLowerCase().split(this.REGEXPS.tokenize).filter(Boolean);
        if (!tokensA.length || !tokensB.length) {
            return 0;
        }
        var uniqTokensB = tokensB.filter((token => !tokensA.includes(token)));
        var distanceB = uniqTokensB.join(" ").length / tokensB.join(" ").length;
        return 1 - distanceB;
    },
    _isValidByline(node, matchString) {
        var rel = node.getAttribute("rel");
        var itemprop = node.getAttribute("itemprop");
        var bylineLength = node.textContent.trim().length;
        return (rel === "author" || itemprop && itemprop.includes("author") || this.REGEXPS.byline.test(matchString)) && !!bylineLength && bylineLength < 100;
    },
    _getNodeAncestors(node, maxDepth) {
        maxDepth = maxDepth || 0;
        var i = 0, ancestors = [];
        while (node.parentNode) {
            ancestors.push(node.parentNode);
            if (maxDepth && ++i === maxDepth) {
                break;
            }
            node = node.parentNode;
        }
        return ancestors;
    },
    _grabArticle(page) {
        this.log("**** grabArticle ****");
        var doc = this._doc;
        var isPaging = page !== null;
        page = page ? page : this._doc.body;
        if (!page) {
            this.log("No body found in document. Abort.");
            return null;
        }
        var pageCacheHtml = page.innerHTML;
        while (true) {
            this.log("Starting grabArticle loop");
            var stripUnlikelyCandidates = this._flagIsActive(this.FLAG_STRIP_UNLIKELYS);
            var elementsToScore = [];
            var node = this._doc.documentElement;
            let shouldRemoveTitleHeader = true;
            while (node) {
                if (node.tagName === "HTML") {
                    this._articleLang = node.getAttribute("lang");
                }
                var matchString = node.className + " " + node.id;
                if (!this._isProbablyVisible(node)) {
                    this.log("Removing hidden node - " + matchString);
                    node = this._removeAndGetNext(node);
                    continue;
                }
                if (node.getAttribute("aria-modal") == "true" && node.getAttribute("role") == "dialog") {
                    node = this._removeAndGetNext(node);
                    continue;
                }
                if (!this._articleByline && !this._metadata.byline && this._isValidByline(node, matchString)) {
                    var endOfSearchMarkerNode = this._getNextNode(node, true);
                    var next = this._getNextNode(node);
                    var itemPropNameNode = null;
                    while (next && next != endOfSearchMarkerNode) {
                        var itemprop = next.getAttribute("itemprop");
                        if (itemprop && itemprop.includes("name")) {
                            itemPropNameNode = next;
                            break;
                        } else {
                            next = this._getNextNode(next);
                        }
                    }
                    this._articleByline = (itemPropNameNode ?? node).textContent.trim();
                    node = this._removeAndGetNext(node);
                    continue;
                }
                if (shouldRemoveTitleHeader && this._headerDuplicatesTitle(node)) {
                    this.log("Removing header: ", node.textContent.trim(), this._articleTitle.trim());
                    shouldRemoveTitleHeader = false;
                    node = this._removeAndGetNext(node);
                    continue;
                }
                if (stripUnlikelyCandidates) {
                    if (this.REGEXPS.unlikelyCandidates.test(matchString) && !this.REGEXPS.okMaybeItsACandidate.test(matchString) && !this._hasAncestorTag(node, "table") && !this._hasAncestorTag(node, "code") && node.tagName !== "BODY" && node.tagName !== "A") {
                        this.log("Removing unlikely candidate - " + matchString);
                        node = this._removeAndGetNext(node);
                        continue;
                    }
                    if (this.UNLIKELY_ROLES.includes(node.getAttribute("role"))) {
                        this.log("Removing content with role " + node.getAttribute("role") + " - " + matchString);
                        node = this._removeAndGetNext(node);
                        continue;
                    }
                }
                if ((node.tagName === "DIV" || node.tagName === "SECTION" || node.tagName === "HEADER" || node.tagName === "H1" || node.tagName === "H2" || node.tagName === "H3" || node.tagName === "H4" || node.tagName === "H5" || node.tagName === "H6") && this._isElementWithoutContent(node)) {
                    node = this._removeAndGetNext(node);
                    continue;
                }
                if (this.DEFAULT_TAGS_TO_SCORE.includes(node.tagName)) {
                    elementsToScore.push(node);
                }
                if (node.tagName === "DIV") {
                    var p = null;
                    var childNode = node.firstChild;
                    while (childNode) {
                        var nextSibling = childNode.nextSibling;
                        if (this._isPhrasingContent(childNode)) {
                            if (p !== null) {
                                p.appendChild(childNode);
                            } else if (!this._isWhitespace(childNode)) {
                                p = doc.createElement("p");
                                node.replaceChild(p, childNode);
                                p.appendChild(childNode);
                            }
                        } else if (p !== null) {
                            while (p.lastChild && this._isWhitespace(p.lastChild)) {
                                p.lastChild.remove();
                            }
                            p = null;
                        }
                        childNode = nextSibling;
                    }
                    if (this._hasSingleTagInsideElement(node, "P") && this._getLinkDensity(node) < .25) {
                        var newNode = node.children[0];
                        node.parentNode.replaceChild(newNode, node);
                        node = newNode;
                        elementsToScore.push(node);
                    } else if (!this._hasChildBlockElement(node)) {
                        node = this._setNodeTag(node, "P");
                        elementsToScore.push(node);
                    }
                }
                node = this._getNextNode(node);
            }
            var candidates = [];
            this._forEachNode(elementsToScore, (function(elementToScore) {
                if (!elementToScore.parentNode || typeof elementToScore.parentNode.tagName === "undefined") {
                    return;
                }
                var innerText = this._getInnerText(elementToScore);
                if (innerText.length < 25) {
                    return;
                }
                var ancestors = this._getNodeAncestors(elementToScore, 5);
                if (ancestors.length === 0) {
                    return;
                }
                var contentScore = 0;
                contentScore += 1;
                contentScore += innerText.split(this.REGEXPS.commas).length;
                contentScore += Math.min(Math.floor(innerText.length / 100), 3);
                this._forEachNode(ancestors, (function(ancestor, level) {
                    if (!ancestor.tagName || !ancestor.parentNode || typeof ancestor.parentNode.tagName === "undefined") {
                        return;
                    }
                    if (typeof ancestor.readability === "undefined") {
                        this._initializeNode(ancestor);
                        candidates.push(ancestor);
                    }
                    if (level === 0) {
                        var scoreDivider = 1;
                    } else if (level === 1) {
                        scoreDivider = 2;
                    } else {
                        scoreDivider = level * 3;
                    }
                    ancestor.readability.contentScore += contentScore / scoreDivider;
                }));
            }));
            var topCandidates = [];
            for (var c = 0, cl = candidates.length; c < cl; c += 1) {
                var candidate = candidates[c];
                var candidateScore = candidate.readability.contentScore * (1 - this._getLinkDensity(candidate));
                candidate.readability.contentScore = candidateScore;
                this.log("Candidate:", candidate, "with score " + candidateScore);
                for (var t = 0; t < this._nbTopCandidates; t++) {
                    var aTopCandidate = topCandidates[t];
                    if (!aTopCandidate || candidateScore > aTopCandidate.readability.contentScore) {
                        topCandidates.splice(t, 0, candidate);
                        if (topCandidates.length > this._nbTopCandidates) {
                            topCandidates.pop();
                        }
                        break;
                    }
                }
            }
            var topCandidate = topCandidates[0] || null;
            var neededToCreateTopCandidate = false;
            var parentOfTopCandidate;
            if (topCandidate === null || topCandidate.tagName === "BODY") {
                topCandidate = doc.createElement("DIV");
                neededToCreateTopCandidate = true;
                while (page.firstChild) {
                    this.log("Moving child out:", page.firstChild);
                    topCandidate.appendChild(page.firstChild);
                }
                page.appendChild(topCandidate);
                this._initializeNode(topCandidate);
            } else if (topCandidate) {
                var alternativeCandidateAncestors = [];
                for (var i = 1; i < topCandidates.length; i++) {
                    if (topCandidates[i].readability.contentScore / topCandidate.readability.contentScore >= .75) {
                        alternativeCandidateAncestors.push(this._getNodeAncestors(topCandidates[i]));
                    }
                }
                var MINIMUM_TOPCANDIDATES = 3;
                if (alternativeCandidateAncestors.length >= MINIMUM_TOPCANDIDATES) {
                    parentOfTopCandidate = topCandidate.parentNode;
                    while (parentOfTopCandidate.tagName !== "BODY") {
                        var listsContainingThisAncestor = 0;
                        for (var ancestorIndex = 0; ancestorIndex < alternativeCandidateAncestors.length && listsContainingThisAncestor < MINIMUM_TOPCANDIDATES; ancestorIndex++) {
                            listsContainingThisAncestor += Number(alternativeCandidateAncestors[ancestorIndex].includes(parentOfTopCandidate));
                        }
                        if (listsContainingThisAncestor >= MINIMUM_TOPCANDIDATES) {
                            topCandidate = parentOfTopCandidate;
                            break;
                        }
                        parentOfTopCandidate = parentOfTopCandidate.parentNode;
                    }
                }
                if (!topCandidate.readability) {
                    this._initializeNode(topCandidate);
                }
                parentOfTopCandidate = topCandidate.parentNode;
                var lastScore = topCandidate.readability.contentScore;
                var scoreThreshold = lastScore / 3;
                while (parentOfTopCandidate.tagName !== "BODY") {
                    if (!parentOfTopCandidate.readability) {
                        parentOfTopCandidate = parentOfTopCandidate.parentNode;
                        continue;
                    }
                    var parentScore = parentOfTopCandidate.readability.contentScore;
                    if (parentScore < scoreThreshold) {
                        break;
                    }
                    if (parentScore > lastScore) {
                        topCandidate = parentOfTopCandidate;
                        break;
                    }
                    lastScore = parentOfTopCandidate.readability.contentScore;
                    parentOfTopCandidate = parentOfTopCandidate.parentNode;
                }
                parentOfTopCandidate = topCandidate.parentNode;
                while (parentOfTopCandidate.tagName != "BODY" && parentOfTopCandidate.children.length == 1) {
                    topCandidate = parentOfTopCandidate;
                    parentOfTopCandidate = topCandidate.parentNode;
                }
                if (!topCandidate.readability) {
                    this._initializeNode(topCandidate);
                }
            }
            var articleContent = doc.createElement("DIV");
            if (isPaging) {
                articleContent.id = "readability-content";
            }
            var siblingScoreThreshold = Math.max(10, topCandidate.readability.contentScore * .2);
            parentOfTopCandidate = topCandidate.parentNode;
            var siblings = parentOfTopCandidate.children;
            for (var s = 0, sl = siblings.length; s < sl; s++) {
                var sibling = siblings[s];
                var append = false;
                this.log("Looking at sibling node:", sibling, sibling.readability ? "with score " + sibling.readability.contentScore : "");
                this.log("Sibling has score", sibling.readability ? sibling.readability.contentScore : "Unknown");
                if (sibling === topCandidate) {
                    append = true;
                } else {
                    var contentBonus = 0;
                    if (sibling.className === topCandidate.className && topCandidate.className !== "") {
                        contentBonus += topCandidate.readability.contentScore * .2;
                    }
                    if (sibling.readability && sibling.readability.contentScore + contentBonus >= siblingScoreThreshold) {
                        append = true;
                    } else if (sibling.nodeName === "P") {
                        var linkDensity = this._getLinkDensity(sibling);
                        var nodeContent = this._getInnerText(sibling);
                        var nodeLength = nodeContent.length;
                        if (nodeLength > 80 && linkDensity < .25) {
                            append = true;
                        } else if (nodeLength < 80 && nodeLength > 0 && linkDensity === 0 && nodeContent.search(/\.( |$)/) !== -1) {
                            append = true;
                        }
                    }
                }
                if (append) {
                    this.log("Appending node:", sibling);
                    if (!this.ALTER_TO_DIV_EXCEPTIONS.includes(sibling.nodeName)) {
                        this.log("Altering sibling:", sibling, "to div.");
                        sibling = this._setNodeTag(sibling, "DIV");
                    }
                    articleContent.appendChild(sibling);
                    siblings = parentOfTopCandidate.children;
                    s -= 1;
                    sl -= 1;
                }
            }
            if (this._debug) {
                this.log("Article content pre-prep: " + articleContent.innerHTML);
            }
            this._prepArticle(articleContent);
            if (this._debug) {
                this.log("Article content post-prep: " + articleContent.innerHTML);
            }
            if (neededToCreateTopCandidate) {
                topCandidate.id = "readability-page-1";
                topCandidate.className = "page";
            } else {
                var div = doc.createElement("DIV");
                div.id = "readability-page-1";
                div.className = "page";
                while (articleContent.firstChild) {
                    div.appendChild(articleContent.firstChild);
                }
                articleContent.appendChild(div);
            }
            if (this._debug) {
                this.log("Article content after paging: " + articleContent.innerHTML);
            }
            var parseSuccessful = true;
            var textLength = this._getInnerText(articleContent, true).length;
            if (textLength < this._charThreshold) {
                parseSuccessful = false;
                page.innerHTML = pageCacheHtml;
                this._attempts.push({
                    articleContent: articleContent,
                    textLength: textLength
                });
                if (this._flagIsActive(this.FLAG_STRIP_UNLIKELYS)) {
                    this._removeFlag(this.FLAG_STRIP_UNLIKELYS);
                } else if (this._flagIsActive(this.FLAG_WEIGHT_CLASSES)) {
                    this._removeFlag(this.FLAG_WEIGHT_CLASSES);
                } else if (this._flagIsActive(this.FLAG_CLEAN_CONDITIONALLY)) {
                    this._removeFlag(this.FLAG_CLEAN_CONDITIONALLY);
                } else {
                    this._attempts.sort((function(a, b) {
                        return b.textLength - a.textLength;
                    }));
                    if (!this._attempts[0].textLength) {
                        return null;
                    }
                    articleContent = this._attempts[0].articleContent;
                    parseSuccessful = true;
                }
            }
            if (parseSuccessful) {
                var ancestors = [ parentOfTopCandidate, topCandidate ].concat(this._getNodeAncestors(parentOfTopCandidate));
                this._someNode(ancestors, (function(ancestor) {
                    if (!ancestor.tagName) {
                        return false;
                    }
                    var articleDir = ancestor.getAttribute("dir");
                    if (articleDir) {
                        this._articleDir = articleDir;
                        return true;
                    }
                    return false;
                }));
                return articleContent;
            }
        }
    },
    _unescapeHtmlEntities(str) {
        if (!str) {
            return str;
        }
        var htmlEscapeMap = this.HTML_ESCAPE_MAP;
        return str.replace(/&(quot|amp|apos|lt|gt);/g, (function(_, tag) {
            return htmlEscapeMap[tag];
        })).replace(/&#(?:x([0-9a-f]+)|([0-9]+));/gi, (function(_, hex, numStr) {
            var num = parseInt(hex || numStr, hex ? 16 : 10);
            if (num == 0 || num > 1114111 || num >= 55296 && num <= 57343) {
                num = 65533;
            }
            return String.fromCodePoint(num);
        }));
    },
    _getJSONLD(doc) {
        var scripts = this._getAllNodesWithTag(doc, [ "script" ]);
        var metadata;
        this._forEachNode(scripts, (function(jsonLdElement) {
            if (!metadata && jsonLdElement.getAttribute("type") === "application/ld+json") {
                try {
                    var content = jsonLdElement.textContent.replace(/^\s*<!\[CDATA\[|\]\]>\s*$/g, "");
                    var parsed = JSON.parse(content);
                    if (Array.isArray(parsed)) {
                        parsed = parsed.find((it => it["@type"] && it["@type"].match(this.REGEXPS.jsonLdArticleTypes)));
                        if (!parsed) {
                            return;
                        }
                    }
                    var schemaDotOrgRegex = /^https?\:\/\/schema\.org\/?$/;
                    var matches = typeof parsed["@context"] === "string" && parsed["@context"].match(schemaDotOrgRegex) || typeof parsed["@context"] === "object" && typeof parsed["@context"]["@vocab"] == "string" && parsed["@context"]["@vocab"].match(schemaDotOrgRegex);
                    if (!matches) {
                        return;
                    }
                    if (!parsed["@type"] && Array.isArray(parsed["@graph"])) {
                        parsed = parsed["@graph"].find((it => (it["@type"] || "").match(this.REGEXPS.jsonLdArticleTypes)));
                    }
                    if (!parsed || !parsed["@type"] || !parsed["@type"].match(this.REGEXPS.jsonLdArticleTypes)) {
                        return;
                    }
                    metadata = {};
                    if (typeof parsed.name === "string" && typeof parsed.headline === "string" && parsed.name !== parsed.headline) {
                        var title = this._getArticleTitle();
                        var nameMatches = this._textSimilarity(parsed.name, title) > .75;
                        var headlineMatches = this._textSimilarity(parsed.headline, title) > .75;
                        if (headlineMatches && !nameMatches) {
                            metadata.title = parsed.headline;
                        } else {
                            metadata.title = parsed.name;
                        }
                    } else if (typeof parsed.name === "string") {
                        metadata.title = parsed.name.trim();
                    } else if (typeof parsed.headline === "string") {
                        metadata.title = parsed.headline.trim();
                    }
                    if (parsed.author) {
                        if (typeof parsed.author.name === "string") {
                            metadata.byline = parsed.author.name.trim();
                        } else if (Array.isArray(parsed.author) && parsed.author[0] && typeof parsed.author[0].name === "string") {
                            metadata.byline = parsed.author.filter((function(author) {
                                return author && typeof author.name === "string";
                            })).map((function(author) {
                                return author.name.trim();
                            })).join(", ");
                        }
                    }
                    if (typeof parsed.description === "string") {
                        metadata.excerpt = parsed.description.trim();
                    }
                    if (parsed.publisher && typeof parsed.publisher.name === "string") {
                        metadata.siteName = parsed.publisher.name.trim();
                    }
                    if (typeof parsed.datePublished === "string") {
                        metadata.datePublished = parsed.datePublished.trim();
                    }
                } catch (err) {
                    this.log(err.message);
                }
            }
        }));
        return metadata ? metadata : {};
    },
    _getArticleMetadata(jsonld) {
        var metadata = {};
        var values = {};
        var metaElements = this._doc.getElementsByTagName("meta");
        var propertyPattern = /\s*(article|dc|dcterm|og|twitter)\s*:\s*(author|creator|description|published_time|title|site_name)\s*/gi;
        var namePattern = /^\s*(?:(dc|dcterm|og|twitter|parsely|weibo:(article|webpage))\s*[-\.:]\s*)?(author|creator|pub-date|description|title|site_name)\s*$/i;
        this._forEachNode(metaElements, (function(element) {
            var elementName = element.getAttribute("name");
            var elementProperty = element.getAttribute("property");
            var content = element.getAttribute("content");
            if (!content) {
                return;
            }
            var matches = null;
            var name = null;
            if (elementProperty) {
                matches = elementProperty.match(propertyPattern);
                if (matches) {
                    name = matches[0].toLowerCase().replace(/\s/g, "");
                    values[name] = content.trim();
                }
            }
            if (!matches && elementName && namePattern.test(elementName)) {
                name = elementName;
                if (content) {
                    name = name.toLowerCase().replace(/\s/g, "").replace(/\./g, ":");
                    values[name] = content.trim();
                }
            }
        }));
        metadata.title = jsonld.title || values["dc:title"] || values["dcterm:title"] || values["og:title"] || values["weibo:article:title"] || values["weibo:webpage:title"] || values.title || values["twitter:title"] || values["parsely-title"];
        if (!metadata.title) {
            metadata.title = this._getArticleTitle();
        }
        const articleAuthor = typeof values["article:author"] === "string" && !this._isUrl(values["article:author"]) ? values["article:author"] : undefined;
        metadata.byline = jsonld.byline || values["dc:creator"] || values["dcterm:creator"] || values.author || values["parsely-author"] || articleAuthor;
        metadata.excerpt = jsonld.excerpt || values["dc:description"] || values["dcterm:description"] || values["og:description"] || values["weibo:article:description"] || values["weibo:webpage:description"] || values.description || values["twitter:description"];
        metadata.siteName = jsonld.siteName || values["og:site_name"];
        metadata.publishedTime = jsonld.datePublished || values["article:published_time"] || values["parsely-pub-date"] || null;
        metadata.title = this._unescapeHtmlEntities(metadata.title);
        metadata.byline = this._unescapeHtmlEntities(metadata.byline);
        metadata.excerpt = this._unescapeHtmlEntities(metadata.excerpt);
        metadata.siteName = this._unescapeHtmlEntities(metadata.siteName);
        metadata.publishedTime = this._unescapeHtmlEntities(metadata.publishedTime);
        return metadata;
    },
    _isSingleImage(node) {
        while (node) {
            if (node.tagName === "IMG") {
                return true;
            }
            if (node.children.length !== 1 || node.textContent.trim() !== "") {
                return false;
            }
            node = node.children[0];
        }
        return false;
    },
    _unwrapNoscriptImages(doc) {
        var imgs = Array.from(doc.getElementsByTagName("img"));
        this._forEachNode(imgs, (function(img) {
            for (var i = 0; i < img.attributes.length; i++) {
                var attr = img.attributes[i];
                switch (attr.name) {
                  case "src":
                  case "srcset":
                  case "data-src":
                  case "data-srcset":
                    return;
                }
                if (/\.(jpg|jpeg|png|webp)/i.test(attr.value)) {
                    return;
                }
            }
            img.remove();
        }));
        var noscripts = Array.from(doc.getElementsByTagName("noscript"));
        this._forEachNode(noscripts, (function(noscript) {
            if (!this._isSingleImage(noscript)) {
                return;
            }
            var tmp = doc.createElement("div");
            tmp.innerHTML = noscript.innerHTML;
            var prevElement = noscript.previousElementSibling;
            if (prevElement && this._isSingleImage(prevElement)) {
                var prevImg = prevElement;
                if (prevImg.tagName !== "IMG") {
                    prevImg = prevElement.getElementsByTagName("img")[0];
                }
                var newImg = tmp.getElementsByTagName("img")[0];
                for (var i = 0; i < prevImg.attributes.length; i++) {
                    var attr = prevImg.attributes[i];
                    if (attr.value === "") {
                        continue;
                    }
                    if (attr.name === "src" || attr.name === "srcset" || /\.(jpg|jpeg|png|webp)/i.test(attr.value)) {
                        if (newImg.getAttribute(attr.name) === attr.value) {
                            continue;
                        }
                        var attrName = attr.name;
                        if (newImg.hasAttribute(attrName)) {
                            attrName = "data-old-" + attrName;
                        }
                        newImg.setAttribute(attrName, attr.value);
                    }
                }
                noscript.parentNode.replaceChild(tmp.firstElementChild, prevElement);
            }
        }));
    },
    _removeScripts(doc) {
        this._removeNodes(this._getAllNodesWithTag(doc, [ "script", "noscript" ]));
    },
    _hasSingleTagInsideElement(element, tag) {
        if (element.children.length != 1 || element.children[0].tagName !== tag) {
            return false;
        }
        return !this._someNode(element.childNodes, (function(node) {
            return node.nodeType === this.TEXT_NODE && this.REGEXPS.hasContent.test(node.textContent);
        }));
    },
    _isElementWithoutContent(node) {
        return node.nodeType === this.ELEMENT_NODE && !node.textContent.trim().length && (!node.children.length || node.children.length == node.getElementsByTagName("br").length + node.getElementsByTagName("hr").length);
    },
    _hasChildBlockElement(element) {
        return this._someNode(element.childNodes, (function(node) {
            return this.DIV_TO_P_ELEMS.has(node.tagName) || this._hasChildBlockElement(node);
        }));
    },
    _isPhrasingContent(node) {
        return node.nodeType === this.TEXT_NODE || this.PHRASING_ELEMS.includes(node.tagName) || (node.tagName === "A" || node.tagName === "DEL" || node.tagName === "INS") && this._everyNode(node.childNodes, this._isPhrasingContent);
    },
    _isWhitespace(node) {
        return node.nodeType === this.TEXT_NODE && node.textContent.trim().length === 0 || node.nodeType === this.ELEMENT_NODE && node.tagName === "BR";
    },
    _getInnerText(e, normalizeSpaces) {
        normalizeSpaces = typeof normalizeSpaces === "undefined" ? true : normalizeSpaces;
        var textContent = e.textContent.trim();
        if (normalizeSpaces) {
            return textContent.replace(this.REGEXPS.normalize, " ");
        }
        return textContent;
    },
    _getCharCount(e, s) {
        s = s || ",";
        return this._getInnerText(e).split(s).length - 1;
    },
    _cleanStyles(e) {
        if (!e || e.tagName.toLowerCase() === "svg") {
            return;
        }
        for (var i = 0; i < this.PRESENTATIONAL_ATTRIBUTES.length; i++) {
            e.removeAttribute(this.PRESENTATIONAL_ATTRIBUTES[i]);
        }
        if (this.DEPRECATED_SIZE_ATTRIBUTE_ELEMS.includes(e.tagName)) {
            e.removeAttribute("width");
            e.removeAttribute("height");
        }
        var cur = e.firstElementChild;
        while (cur !== null) {
            this._cleanStyles(cur);
            cur = cur.nextElementSibling;
        }
    },
    _getLinkDensity(element) {
        var textLength = this._getInnerText(element).length;
        if (textLength === 0) {
            return 0;
        }
        var linkLength = 0;
        this._forEachNode(element.getElementsByTagName("a"), (function(linkNode) {
            var href = linkNode.getAttribute("href");
            var coefficient = href && this.REGEXPS.hashUrl.test(href) ? .3 : 1;
            linkLength += this._getInnerText(linkNode).length * coefficient;
        }));
        return linkLength / textLength;
    },
    _getClassWeight(e) {
        if (!this._flagIsActive(this.FLAG_WEIGHT_CLASSES)) {
            return 0;
        }
        var weight = 0;
        if (typeof e.className === "string" && e.className !== "") {
            if (this.REGEXPS.negative.test(e.className)) {
                weight -= 25;
            }
            if (this.REGEXPS.positive.test(e.className)) {
                weight += 25;
            }
        }
        if (typeof e.id === "string" && e.id !== "") {
            if (this.REGEXPS.negative.test(e.id)) {
                weight -= 25;
            }
            if (this.REGEXPS.positive.test(e.id)) {
                weight += 25;
            }
        }
        return weight;
    },
    _clean(e, tag) {
        var isEmbed = [ "object", "embed", "iframe" ].includes(tag);
        this._removeNodes(this._getAllNodesWithTag(e, [ tag ]), (function(element) {
            if (isEmbed) {
                for (var i = 0; i < element.attributes.length; i++) {
                    if (this._allowedVideoRegex.test(element.attributes[i].value)) {
                        return false;
                    }
                }
                if (element.tagName === "object" && this._allowedVideoRegex.test(element.innerHTML)) {
                    return false;
                }
            }
            return true;
        }));
    },
    _hasAncestorTag(node, tagName, maxDepth, filterFn) {
        maxDepth = maxDepth || 3;
        tagName = tagName.toUpperCase();
        var depth = 0;
        while (node.parentNode) {
            if (maxDepth > 0 && depth > maxDepth) {
                return false;
            }
            if (node.parentNode.tagName === tagName && (!filterFn || filterFn(node.parentNode))) {
                return true;
            }
            node = node.parentNode;
            depth++;
        }
        return false;
    },
    _getRowAndColumnCount(table) {
        var rows = 0;
        var columns = 0;
        var trs = table.getElementsByTagName("tr");
        for (var i = 0; i < trs.length; i++) {
            var rowspan = trs[i].getAttribute("rowspan") || 0;
            if (rowspan) {
                rowspan = parseInt(rowspan, 10);
            }
            rows += rowspan || 1;
            var columnsInThisRow = 0;
            var cells = trs[i].getElementsByTagName("td");
            for (var j = 0; j < cells.length; j++) {
                var colspan = cells[j].getAttribute("colspan") || 0;
                if (colspan) {
                    colspan = parseInt(colspan, 10);
                }
                columnsInThisRow += colspan || 1;
            }
            columns = Math.max(columns, columnsInThisRow);
        }
        return {
            rows: rows,
            columns: columns
        };
    },
    _markDataTables(root) {
        var tables = root.getElementsByTagName("table");
        for (var i = 0; i < tables.length; i++) {
            var table = tables[i];
            var role = table.getAttribute("role");
            if (role == "presentation") {
                table._readabilityDataTable = false;
                continue;
            }
            var datatable = table.getAttribute("datatable");
            if (datatable == "0") {
                table._readabilityDataTable = false;
                continue;
            }
            var summary = table.getAttribute("summary");
            if (summary) {
                table._readabilityDataTable = true;
                continue;
            }
            var caption = table.getElementsByTagName("caption")[0];
            if (caption && caption.childNodes.length) {
                table._readabilityDataTable = true;
                continue;
            }
            var dataTableDescendants = [ "col", "colgroup", "tfoot", "thead", "th" ];
            var descendantExists = function(tag) {
                return !!table.getElementsByTagName(tag)[0];
            };
            if (dataTableDescendants.some(descendantExists)) {
                this.log("Data table because found data-y descendant");
                table._readabilityDataTable = true;
                continue;
            }
            if (table.getElementsByTagName("table")[0]) {
                table._readabilityDataTable = false;
                continue;
            }
            var sizeInfo = this._getRowAndColumnCount(table);
            if (sizeInfo.columns == 1 || sizeInfo.rows == 1) {
                table._readabilityDataTable = false;
                continue;
            }
            if (sizeInfo.rows >= 10 || sizeInfo.columns > 4) {
                table._readabilityDataTable = true;
                continue;
            }
            table._readabilityDataTable = sizeInfo.rows * sizeInfo.columns > 10;
        }
    },
    _fixLazyImages(root) {
        this._forEachNode(this._getAllNodesWithTag(root, [ "img", "picture", "figure" ]), (function(elem) {
            if (elem.src && this.REGEXPS.b64DataUrl.test(elem.src)) {
                var parts = this.REGEXPS.b64DataUrl.exec(elem.src);
                if (parts[1] === "image/svg+xml") {
                    return;
                }
                var srcCouldBeRemoved = false;
                for (var i = 0; i < elem.attributes.length; i++) {
                    var attr = elem.attributes[i];
                    if (attr.name === "src") {
                        continue;
                    }
                    if (/\.(jpg|jpeg|png|webp)/i.test(attr.value)) {
                        srcCouldBeRemoved = true;
                        break;
                    }
                }
                if (srcCouldBeRemoved) {
                    var b64starts = parts[0].length;
                    var b64length = elem.src.length - b64starts;
                    if (b64length < 133) {
                        elem.removeAttribute("src");
                    }
                }
            }
            if ((elem.src || elem.srcset && elem.srcset != "null") && !elem.className.toLowerCase().includes("lazy")) {
                return;
            }
            for (var j = 0; j < elem.attributes.length; j++) {
                attr = elem.attributes[j];
                if (attr.name === "src" || attr.name === "srcset" || attr.name === "alt") {
                    continue;
                }
                var copyTo = null;
                if (/\.(jpg|jpeg|png|webp)\s+\d/.test(attr.value)) {
                    copyTo = "srcset";
                } else if (/^\s*\S+\.(jpg|jpeg|png|webp)\S*\s*$/.test(attr.value)) {
                    copyTo = "src";
                }
                if (copyTo) {
                    if (elem.tagName === "IMG" || elem.tagName === "PICTURE") {
                        elem.setAttribute(copyTo, attr.value);
                    } else if (elem.tagName === "FIGURE" && !this._getAllNodesWithTag(elem, [ "img", "picture" ]).length) {
                        var img = this._doc.createElement("img");
                        img.setAttribute(copyTo, attr.value);
                        elem.appendChild(img);
                    }
                }
            }
        }));
    },
    _getTextDensity(e, tags) {
        var textLength = this._getInnerText(e, true).length;
        if (textLength === 0) {
            return 0;
        }
        var childrenLength = 0;
        var children = this._getAllNodesWithTag(e, tags);
        this._forEachNode(children, (child => childrenLength += this._getInnerText(child, true).length));
        return childrenLength / textLength;
    },
    _cleanConditionally(e, tag) {
        if (!this._flagIsActive(this.FLAG_CLEAN_CONDITIONALLY)) {
            return;
        }
        this._removeNodes(this._getAllNodesWithTag(e, [ tag ]), (function(node) {
            var isDataTable = function(t) {
                return t._readabilityDataTable;
            };
            var isList = tag === "ul" || tag === "ol";
            if (!isList) {
                var listLength = 0;
                var listNodes = this._getAllNodesWithTag(node, [ "ul", "ol" ]);
                this._forEachNode(listNodes, (list => listLength += this._getInnerText(list).length));
                isList = listLength / this._getInnerText(node).length > .9;
            }
            if (tag === "table" && isDataTable(node)) {
                return false;
            }
            if (this._hasAncestorTag(node, "table", -1, isDataTable)) {
                return false;
            }
            if (this._hasAncestorTag(node, "code")) {
                return false;
            }
            if ([ ...node.getElementsByTagName("table") ].some((tbl => tbl._readabilityDataTable))) {
                return false;
            }
            var weight = this._getClassWeight(node);
            this.log("Cleaning Conditionally", node);
            var contentScore = 0;
            if (weight + contentScore < 0) {
                return true;
            }
            if (this._getCharCount(node, ",") < 10) {
                var p = node.getElementsByTagName("p").length;
                var img = node.getElementsByTagName("img").length;
                var li = node.getElementsByTagName("li").length - 100;
                var input = node.getElementsByTagName("input").length;
                var headingDensity = this._getTextDensity(node, [ "h1", "h2", "h3", "h4", "h5", "h6" ]);
                var embedCount = 0;
                var embeds = this._getAllNodesWithTag(node, [ "object", "embed", "iframe" ]);
                for (var i = 0; i < embeds.length; i++) {
                    for (var j = 0; j < embeds[i].attributes.length; j++) {
                        if (this._allowedVideoRegex.test(embeds[i].attributes[j].value)) {
                            return false;
                        }
                    }
                    if (embeds[i].tagName === "object" && this._allowedVideoRegex.test(embeds[i].innerHTML)) {
                        return false;
                    }
                    embedCount++;
                }
                var innerText = this._getInnerText(node);
                if (this.REGEXPS.adWords.test(innerText) || this.REGEXPS.loadingWords.test(innerText)) {
                    return true;
                }
                var contentLength = innerText.length;
                var linkDensity = this._getLinkDensity(node);
                var textishTags = [ "SPAN", "LI", "TD" ].concat(Array.from(this.DIV_TO_P_ELEMS));
                var textDensity = this._getTextDensity(node, textishTags);
                var isFigureChild = this._hasAncestorTag(node, "figure");
                const shouldRemoveNode = () => {
                    const errs = [];
                    if (!isFigureChild && img > 1 && p / img < .5) {
                        errs.push(`Bad p to img ratio (img=${img}, p=${p})`);
                    }
                    if (!isList && li > p) {
                        errs.push(`Too many li's outside of a list. (li=${li} > p=${p})`);
                    }
                    if (input > Math.floor(p / 3)) {
                        errs.push(`Too many inputs per p. (input=${input}, p=${p})`);
                    }
                    if (!isList && !isFigureChild && headingDensity < .9 && contentLength < 25 && (img === 0 || img > 2) && linkDensity > 0) {
                        errs.push(`Suspiciously short. (headingDensity=${headingDensity}, img=${img}, linkDensity=${linkDensity})`);
                    }
                    if (!isList && weight < 25 && linkDensity > .2 + this._linkDensityModifier) {
                        errs.push(`Low weight and a little linky. (linkDensity=${linkDensity})`);
                    }
                    if (weight >= 25 && linkDensity > .5 + this._linkDensityModifier) {
                        errs.push(`High weight and mostly links. (linkDensity=${linkDensity})`);
                    }
                    if (embedCount === 1 && contentLength < 75 || embedCount > 1) {
                        errs.push(`Suspicious embed. (embedCount=${embedCount}, contentLength=${contentLength})`);
                    }
                    if (img === 0 && textDensity === 0) {
                        errs.push(`No useful content. (img=${img}, textDensity=${textDensity})`);
                    }
                    if (errs.length) {
                        this.log("Checks failed", errs);
                        return true;
                    }
                    return false;
                };
                var haveToRemove = shouldRemoveNode();
                if (isList && haveToRemove) {
                    for (var x = 0; x < node.children.length; x++) {
                        let child = node.children[x];
                        if (child.children.length > 1) {
                            return haveToRemove;
                        }
                    }
                    let li_count = node.getElementsByTagName("li").length;
                    if (img == li_count) {
                        return false;
                    }
                }
                return haveToRemove;
            }
            return false;
        }));
    },
    _cleanMatchedNodes(e, filter) {
        var endOfSearchMarkerNode = this._getNextNode(e, true);
        var next = this._getNextNode(e);
        while (next && next != endOfSearchMarkerNode) {
            if (filter.call(this, next, next.className + " " + next.id)) {
                next = this._removeAndGetNext(next);
            } else {
                next = this._getNextNode(next);
            }
        }
    },
    _cleanHeaders(e) {
        let headingNodes = this._getAllNodesWithTag(e, [ "h1", "h2" ]);
        this._removeNodes(headingNodes, (function(node) {
            let shouldRemove = this._getClassWeight(node) < 0;
            if (shouldRemove) {
                this.log("Removing header with low class weight:", node);
            }
            return shouldRemove;
        }));
    },
    _headerDuplicatesTitle(node) {
        if (node.tagName != "H1" && node.tagName != "H2") {
            return false;
        }
        var heading = this._getInnerText(node, false);
        this.log("Evaluating similarity of header:", heading, this._articleTitle);
        return this._textSimilarity(this._articleTitle, heading) > .75;
    },
    _flagIsActive(flag) {
        return (this._flags & flag) > 0;
    },
    _removeFlag(flag) {
        this._flags = this._flags & ~flag;
    },
    _isProbablyVisible(node) {
        return (!node.style || node.style.display != "none") && (!node.style || node.style.visibility != "hidden") && !node.hasAttribute("hidden") && (!node.hasAttribute("aria-hidden") || node.getAttribute("aria-hidden") != "true" || node.className && node.className.includes && node.className.includes("fallback-image"));
    },
    parse() {
        if (this._maxElemsToParse > 0) {
            var numTags = this._doc.getElementsByTagName("*").length;
            if (numTags > this._maxElemsToParse) {
                throw new Error("Aborting parsing document; " + numTags + " elements found");
            }
        }
        this._unwrapNoscriptImages(this._doc);
        var jsonLd = this._disableJSONLD ? {} : this._getJSONLD(this._doc);
        this._removeScripts(this._doc);
        this._prepDocument();
        var metadata = this._getArticleMetadata(jsonLd);
        this._metadata = metadata;
        this._articleTitle = metadata.title;
        var articleContent = this._grabArticle();
        if (!articleContent) {
            return null;
        }
        this.log("Grabbed: " + articleContent.innerHTML);
        this._postProcessContent(articleContent);
        if (!metadata.excerpt) {
            var paragraphs = articleContent.getElementsByTagName("p");
            if (paragraphs.length) {
                metadata.excerpt = paragraphs[0].textContent.trim();
            }
        }
        var textContent = articleContent.textContent;
        return {
            title: this._articleTitle,
            byline: metadata.byline || this._articleByline,
            dir: this._articleDir,
            lang: this._articleLang,
            content: this._serializer(articleContent),
            textContent: textContent,
            length: textContent.length,
            excerpt: metadata.excerpt,
            siteName: metadata.siteName || this._articleSiteName,
            publishedTime: metadata.publishedTime
        };
    }
};

if (typeof module === "object") {
    module.exports = Readability;
}

"use strict";

const PREFIX = "cplus-";

const JSON_NAME = "modeOfUse";

const DEFAULT_VALUE = "noModifications";

const DEFAULT_MODE = "facilePlus";

const APP_NAME = `${PREFIX}app-root`;

const VERSION = "5.5.1";

const PAGE_HOME = "home";

const PAGE_MODES = "modes";

const PAGE_SETTINGS = "settings";

const PAGE_EDIT_SETTING = "edit-setting";

const PAGE_P_MARKUP_SELECTOR = `body > :not([id^=${PREFIX}]) p, body > p`;

const FOCUS_SIZE_BIG = "4px";

const FOCUS_SIZE_HUGE = "10px";

const CURSOR_SIZE_BIG = 56;

const CURSOR_SIZE_HUGE = 128;

const SCROLL_SIZE_BIG = "32px";

const SCROLL_SIZE_HUGE = "48px";

const BTN_CPLUS_SCROLLBAR_MARGIN = 26;

const BTN_CPLUS_POS_DEFAULT = "1em";

const BTN_CPLUS_DRAG_TRESHOLD = 5;

const BTN_RIGHT_POS_DEFAULT = "2em";

const BTN_RIGHT_POS_OPEN = "26em";

const CLICK_FACILITE_BIG_ZONE = "bigZone";

const CLICK_FACILITE_LONG_CLICK = "longClick";

const CLICK_FACILITE_AUTO_CLICK = "autoClick";

const CONTAINER_BUTTONS_ID = `${PREFIX}container-buttons`;

const TEXT_COLOR_SPAN_CLASS = `${PREFIX}colored-text`;

const TEXT_ALTERNATE_LINES = `${PREFIX}alternateLines`;

const BODY_ELEMENTS_FILTER = "script,style,link,meta";

const DARK_BG_COLOR_PROFILE = {
    name: "Palette fonds foncés",
    params: {
        novice_reader: true
    },
    format: {
        line_spacing: 150
    },
    process: [ {
        function: "phonemes",
        format: []
    } ]
};

const DARK_BG_COLOR_PALETTE = {
    colors: [ "#00ffcc", "#12B5AF", "#a0ffe2", "#80aaff", "#c7daff", "#ddddff", "#ff00bd", "#ff47c2", "#c34dd4", "#ff00ed", "#ff99ff", "#e482f4", "#f4acff", "#fcd0ff", "#ff0000", "#ff5353", "#ff8a8a", "#ffbcbc", "#b58e6b", "#cfc3b4", "#ff7900", "#f88e55", "#ffb100", "#ffd200", "#fee347", "#ffff66", "#16b84e", "#66ff33", "#bef574", "#ececec" ]
};

const LIGHT_BG_COLOR_PROFILE = {
    name: "Palette fonds clairs",
    params: {
        novice_reader: true
    },
    format: {
        line_spacing: 150
    },
    process: [ {
        function: "phonemes",
        format: []
    } ]
};

const LIGHT_BG_COLOR_PALETTE = {
    colors: [ "#001e8e", "#454a8e", "#085ebe", "#4574bd", "#6c0277", "#754977", "#81329a", "#a00e77", "#ae45bd", "#c40083", "#bf3030", "#7f3c00", "#b0543f", "#b15b1f", "#6a5500", "#095228", "#1b6300", "#008000", "#333333" ]
};

const PHONEMES = [ {
    phonemes: [ "e^", "e^_comp" ],
    phonetics: "ɛ",
    example: [ "ai, è" ],
    defaultColors: {
        darkBgColor: "#16b84e",
        lightBgColor: "#095228"
    }
}, {
    phonemes: [ "e~" ],
    phonetics: "ɛ̃",
    example: [ "ain, in" ],
    defaultColors: {
        darkBgColor: "#cfc3b4",
        lightBgColor: "#b15b1f"
    }
}, {
    phonemes: [ "a~" ],
    phonetics: "ɑ̃",
    example: [ "an, en" ],
    defaultColors: {
        darkBgColor: "#ff00bd",
        lightBgColor: "#008000"
    }
}, {
    phonemes: [ "o", "o_comp", "o_ouvert" ],
    phonetics: "o",
    example: [ "o, au" ],
    defaultColors: {
        darkBgColor: "#ff99ff",
        lightBgColor: "#c40083"
    }
}, {
    phonemes: [ "k", "k_qu" ],
    phonetics: "k",
    example: [ "qu, k" ],
    defaultColors: {
        darkBgColor: "#00ffcc",
        lightBgColor: "#085ebe"
    }
}, {
    phonemes: [ "s^" ],
    phonetics: "ʃ",
    example: [ "ch, sh" ],
    defaultColors: {
        darkBgColor: "",
        lightBgColor: ""
    }
}, {
    phonemes: [ "e", "e_comp" ],
    phonetics: "e",
    example: [ "é" ],
    defaultColors: {
        darkBgColor: "",
        lightBgColor: ""
    }
}, {
    phonemes: [ "g", "g_u" ],
    phonetics: "g",
    example: [ "gue" ],
    defaultColors: {
        darkBgColor: "",
        lightBgColor: ""
    }
}, {
    phonemes: [ "z^", "z^_g" ],
    phonetics: "ʒ",
    example: [ "j, ge" ],
    defaultColors: {
        darkBgColor: "",
        lightBgColor: ""
    }
}, {
    phonemes: [ "wa" ],
    phonetics: "wa",
    example: [ "oi, oua" ],
    defaultColors: {
        darkBgColor: "",
        lightBgColor: ""
    }
}, {
    phonemes: [ "s", "s_c", "s_t" ],
    phonetics: "s",
    example: [ "ss, ce" ],
    defaultColors: {
        darkBgColor: "",
        lightBgColor: ""
    }
}, {
    phonemes: [ "x~" ],
    phonetics: "œ̃",
    example: [ "un, ein" ],
    defaultColors: {
        darkBgColor: "",
        lightBgColor: ""
    }
}, {
    phonemes: [ "z", "z_s" ],
    phonetics: "z",
    example: [ "z" ],
    defaultColors: {
        darkBgColor: "",
        lightBgColor: ""
    }
}, {
    phonemes: [ "#", "verb_3p", "#_amb" ],
    phonetics: "",
    exampleKey: "colorRead_silentLetter"
}, {
    phonemes: [ "a" ],
    phonetics: "a",
    example: [ "a, â" ]
}, {
    phonemes: [ "q", "q_caduc", "x", "x^" ],
    phonetics: "ø, ə, œ",
    example: [ "e, eu, œ" ]
}, {
    phonemes: [ "i" ],
    phonetics: "i",
    example: [ "i, y" ]
}, {
    phonemes: [ "j" ],
    phonetics: "j",
    example: [ "ill, y" ]
}, {
    phonemes: [ "u" ],
    phonetics: "u",
    example: [ "ou" ]
}, {
    phonemes: [ "y" ],
    phonetics: "y",
    example: [ "u" ]
}, {
    phonemes: [ "o~" ],
    phonetics: "ɔ̃",
    example: [ "on, om" ]
}, {
    phonemes: [ "f", "f_ph" ],
    phonetics: "f",
    example: [ "f, ph" ]
}, {
    phonemes: [ "p" ],
    phonetics: "p",
    example: [ "p" ]
}, {
    phonemes: [ "b" ],
    phonetics: "b",
    example: [ "b" ]
}, {
    phonemes: [ "t" ],
    phonetics: "t",
    example: [ "t" ]
}, {
    phonemes: [ "d" ],
    phonetics: "d",
    example: [ "d" ]
}, {
    phonemes: [ "v" ],
    phonetics: "v",
    example: [ "v" ]
}, {
    phonemes: [ "m" ],
    phonetics: "m",
    example: [ "m" ]
}, {
    phonemes: [ "n" ],
    phonetics: "n",
    example: [ "n" ]
}, {
    phonemes: [ "n~" ],
    phonetics: "ɲ",
    example: [ "gn" ]
}, {
    phonemes: [ "g~" ],
    phonetics: "ŋ",
    example: [ "ng" ]
}, {
    phonemes: [ "l" ],
    phonetics: "l",
    example: [ "l" ]
}, {
    phonemes: [ "r" ],
    phonetics: "ʁ",
    example: [ "r" ]
} ];

"use strict";

let filesServiceIsInstantiated;

class FilesService {
    constructor() {
        if (filesServiceIsInstantiated) {
            throw new Error("FilesService is already instantiated.");
        }
        filesServiceIsInstantiated = true;
    }
    getJSONFile(file) {
        return fetch(chrome.runtime.getURL(`assets/json/${file}.json`)).then((response => response.json())).catch((error => {
            console.error(`Error when retrieving ${file}.json: ${error}.`);
            return error;
        }));
    }
}

"use strict";

let i18nServiceIsInstantiated;

class I18nService {
    locale="en";
    constructor() {
        if (i18nServiceIsInstantiated) {
            throw new Error("I18nService is already instantiated.");
        }
        i18nServiceIsInstantiated = true;
        this.locale = chrome.i18n.getUILanguage();
    }
    getMessage=(message, substitutions = []) => {
        if (!message || message.includes("undefined")) {
            console.warn(`Part of argument for I18nService getMessage() is undefined. Message: "${message}".`);
            return;
        }
        if (substitutions.length > 0 && substitutions.some((str => str?.includes("undefined")))) {
            console.warn(`At least one substitution string for I18nService getMessage() is undefined. Message: "${message}". Substitutions: "${substitutions}".`);
            return;
        }
        return chrome.i18n.getMessage(message, substitutions).trim();
    };
    translate(root) {
        const elements = root.querySelectorAll("[data-i18n]");
        for (const element of elements) {
            element.innerHTML = this.getMessage(element.dataset?.i18n);
        }
        const elementsTitle = root.querySelectorAll("[data-i18n-title]");
        for (const element of elementsTitle) {
            element.title = this.getMessage(element.dataset?.i18nTitle);
        }
    }
}

"use strict";

let pathServiceIsInstantiated;

class PathService {
    path="";
    constructor() {
        if (pathServiceIsInstantiated) {
            throw new Error("PathService is already instantiated.");
        }
        pathServiceIsInstantiated = true;
        this.path = chrome.runtime.getURL("/");
    }
}

"use strict";

let iconsServiceIsInstantiated;

class IconsService {
    constructor() {
        if (iconsServiceIsInstantiated) {
            throw new Error("IconsService is already instantiated.");
        }
        iconsServiceIsInstantiated = true;
    }
    get path() {
        return "";
    }
    loadSprite(root) {
        fetch(chrome.runtime.getURL("assets/icons/orange-icons-sprite.svg")).then((response => response.text())).then((svg => {
            const wrapper = document.createElement("div");
            wrapper.innerHTML = svg;
            wrapper.hidden = true;
            root.insertBefore(wrapper, root.firstChild);
        }));
    }
}

"use strict";

let localStorageServiceIsInstantiated;

class LocalStorageService {
    hostname="";
    tabId;
    constructor() {
        if (localStorageServiceIsInstantiated) {
            throw new Error("LocalStorageService is already instantiated.");
        }
        localStorageServiceIsInstantiated = true;
        this.hostname = window.location.hostname;
        chrome.runtime.sendMessage({
            getTabId: true
        }).then((response => {
            this.tabId = response.tabId;
        })).catch((error => console.error(error)));
    }
    setItem(key, value) {
        chrome.storage.local.set({
            [`${PREFIX}${key}-${this.hostname}`]: value
        });
        chrome.storage.local.set({
            [`latest-${PREFIX}${key}`]: value
        });
        let storeEvent = new CustomEvent(`storage-${key}`, {
            bubbles: true
        });
        window.dispatchEvent(storeEvent);
        if ([ "is-opened", "is-paused" ].includes(key) && this.tabId) {
            chrome.storage.local.set({
                [`${PREFIX}${key}-${this.tabId}`]: value
            });
        }
    }
    getItem(key) {
        if ([ "is-opened", "is-paused" ].includes(key) && this.tabId) {
            return chrome.storage.local.get([ `${PREFIX}${key}-${this.tabId}` ]).then((datas => {
                if (datas[`${PREFIX}${key}-${this.tabId}`]) {
                    return new Promise(((resolve, reject) => {
                        resolve(datas[`${PREFIX}${key}-${this.tabId}`]);
                        reject(new Error(`Could not get ${PREFIX}${key}-${this.tabId} in storage.`));
                    }));
                }
            }));
        } else {
            return chrome.storage.local.get([ `${PREFIX}${key}-${this.hostname}` ]).then((datas => {
                if (datas[`${PREFIX}${key}-${this.hostname}`]) {
                    return new Promise(((resolve, reject) => {
                        resolve(datas[`${PREFIX}${key}-${this.hostname}`]);
                        reject(new Error(`Could not get ${PREFIX}${key}-${this.hostname} in storage.`));
                    }));
                } else {
                    return chrome.storage.local.get([ `latest-${PREFIX}${key}` ]).then((datas => new Promise(((resolve, reject) => {
                        resolve(datas[`latest-${PREFIX}${key}`]);
                        reject(new Error(`Could not get latest-${PREFIX}${key} in storage.`));
                    }))));
                }
            }));
        }
    }
    removeItem(key) {
        chrome.storage.local.remove([ `${PREFIX}${key}-${this.hostname}`, `latest-${PREFIX}${key}` ]);
    }
}

const JsonProfile = (() => {
    let STYLE_CORRESPONDANCE;
    function chaine_sans_accent(str) {
        var TabSpec = {
            "à": "a",
            "á": "a",
            "â": "a",
            "ã": "a",
            "ä": "a",
            "å": "a",
            "ò": "o",
            "ó": "o",
            "ô": "o",
            "õ": "o",
            "ö": "o",
            "ø": "o",
            "è": "e",
            "é": "e",
            "ê": "e",
            "ë": "e",
            "ç": "c",
            "ì": "i",
            "í": "i",
            "î": "i",
            "ï": "i",
            "ù": "u",
            "ú": "u",
            "û": "u",
            "ü": "u",
            "ÿ": "y",
            "ñ": "n"
        };
        var reg = /[àáäâèéêëçìíîïòóôõöøùúûüÿñ_-]/i;
        return str.replace(reg, (function() {
            return TabSpec[arguments[0].toLowerCase()];
        })).toLowerCase();
    }
    function clone_tableau(tab) {
        return tab.slice(0);
    }
    var sampa2lc = {
        p: "p",
        b: "b",
        t: "t",
        d: "d",
        k: "k",
        g: "g",
        f: "f",
        v: "v",
        s: "s",
        z: "z",
        S: "s^",
        Z: "g^",
        j: "j",
        m: "m",
        n: "n",
        J: "g~",
        N: "n~",
        l: "l",
        R: "r",
        w: "wa",
        H: "y",
        i: "i",
        e: "e",
        E: "e^",
        a: "a",
        A: "a",
        o: "o",
        O: "o_ouvert",
        u: "u",
        y: "y",
        2: "x^",
        9: "x",
        "@": "q",
        "e~": "e~",
        "a~": "a~",
        "o~": "o~",
        "9~": "x~",
        "#": "#"
    };
    var syllaphon = JSON.parse('{"v":["a","q","q_caduc","i","o","o_comp","o_ouvert","u","y","e","e_comp","e^","e^_comp","a~","e~","x~","o~","x","x^","wa","w5"],"c":["p","t","k","b","d","g","f","f_ph","s","s^","v","z","z^","l","r","m","n","k_qu","z^_g","g_u","s_c","s_t","z_s","ks","gz"],"s":["j","g~","n~","w"],"#":["#","verb_3p"]}');
    function LCPhoneme(phon, lett) {
        this.phoneme = phon;
        this.lettres = lett;
    }
    LCPhoneme.prototype.estPhoneme = function() {
        return this.phoneme !== null;
    };
    LCPhoneme.prototype.estUneConsonne = function() {
        return syllaphon["c"].indexOf(this.phoneme) > -1;
    };
    LCPhoneme.prototype.estUneVoyelle = function() {
        return syllaphon["v"].indexOf(this.phoneme) > -1;
    };
    LCPhoneme.prototype.estSemiConsonne = function() {
        var p0 = this.phoneme[0];
        if (this.phoneme[1] == "_") {
            return p0 == "j" || p0 == "w" || p0 == "y";
        }
        return false;
    };
    LCPhoneme.prototype.estPhonemeMuet = function() {
        return syllaphon["#"].indexOf(this.phoneme) > -1;
    };
    LCPhoneme.prototype.estSemiVoyelle = function() {
        return syllaphon["s"].indexOf(this.phoneme) > -1;
    };
    LCPhoneme.prototype.estConsonneRedoublee = function() {
        return this.estPhoneme() && (this.estUneConsonne() || this.estSemiConsonne()) && this.lettres.length == 2 && this.lettres[0] == this.lettres[1];
    };
    LCPhoneme.prototype.dedoublerConsonnes = function() {
        this.lettres = this.lettres[0];
    };
    function LCSyllabe() {
        this.phonemes = new Array;
    }
    LCSyllabe.prototype.ajoutePhonemes = function(a, phon) {
        var moi = this;
        if (typeof phon === "undefined") {
            a.forEach((function(element, index, array) {
                moi.phonemes.push(element);
            }));
        } else {
            if (a instanceof Array) {
                a.forEach((function(element, index, array) {
                    moi.phonemes.push(phon[element]);
                }));
            } else {
                this.phonemes.push(phon[a]);
            }
        }
    };
    function LireCouleurEngine() {
        this.MESTESSESLESDESCES = {
            "": "e_comp",
            fr: "e_comp",
            fr_CA: "e^_comp"
        };
        this.autom = JSON.parse('{"\'":[[],{"*":[{},"#",1],"@":[{},"#",1]}],"@":[[],{"*":[{},"#",1],"@":[{},"#",1]}],"_":[[],{"*":[{},"#",1],"@":[{},"#",1]}],"a":[["u","il","in","nc_ai_fin","ai_fin","i","n","m","nm","y_except","y"],{"*":[{},"a",1],"ai_fin":[{"+":"i$"},"e_comp",2],"i":[{"+":"[iî]"},"e^_comp",2],"il":[{"+":"il($|l)"},"a",1],"in":[{"+":"i[nm]([bcçdfghjklnmpqrstvwxz]|$)"},"e~",3,"#comment# toute succession ain aim suivie d une consonne ou d une fin de mot"],"m":[{"+":"m[bp]"},"a~",2,"#comment# règle du m devant m, b, p"],"n":[{"+":"n[bcçdfgjklmpqrstvwxz]"},"a~",2],"nc_ai_fin":["regle_nc_ai_final","e^_comp",2],"nm":[{"+":"n(s?)$"},"a~",2],"u":[{"+":"u"},"o_comp",2],"y":[{"+":"y"},"e^_comp",1],"y_except":[{"+":"y","-":"(^b|cob|cip)"},"a",1,"#comment# exception : baye, cobaye"]}],"b":[["b","plomb"],{"*":[{},"b",1],"b":[{"+":"b"},"b",2],"plomb":[{"+":"(s?)$","-":"plom"},"#",1,"#comment# le b à la fin de plomb ne se prononce pas"]}],"c":[["eiy","choeur_1","choeur_2","chor","psycho","brachio","cheo","chest","chiro","chlo_chlam","chr","h","erc_orc","cisole","c_muet_fin","onc_donc","nc_muet_fin","_spect","_inct","cciey","cc","apostrophe"],{"*":[{},"k",1],"@":["","k",1],"_inct":[{"+":"t(s?)$","-":"in"},"#",1,"#comment# instinct, succinct, distinct"],"_spect":[{"+":"t(s?)$","-":"spe"},"#",1,"#comment# respect, suspect, aspect"],"apostrophe":[{"+":"(\'|’)"},"s",2,"#comment# apostrophe"],"brachio":[{"+":"hio","-":"bra"},"k",2,"#comment# brachiosaure, brachiocéphale"],"c_muet_fin":[{"+":"(s?)$","-":"taba|accro"},"#",1,"#comment# exceptions traitées : tabac, accroc"],"cc":[{"+":"c"},"k",2,"#comment# accorder, accompagner"],"cciey":[{"+":"c[eiyéèêëîï]"},"k",1,"#comment# accident, accepter, coccyx"],"cheo":[{"+":"héo"},"k",2,"#comment# archéo..., trachéo..."],"chest":[{"+":"hest"},"k",2,"#comment# orchestre et les mots de la même famille"],"chiro":[{"+":"hiro[p|m]"},"k",2,"#comment# chiroptère, chiromancie"],"chlo_chlam":[{"+":"hl(o|am)"},"k",2,"#comment# chlorure, chlamyde"],"choeur_1":[{"+":"hoe"},"k",2],"choeur_2":[{"+":"hœ"},"k",2],"chor":[{"+":"hor"},"k",2,"#comment# tous les choral, choriste... exceptions non traitées : chorizo, maillechort"],"chr":[{"+":"hr"},"k",2,"#comment# de chrétien à synchronisé"],"cisole":[{"+":"$","-":"^"},"s_c",1,"#comment# exemple : c est"],"eiy":[{"+":"[eiyéèêëîï]"},"s_c",1],"erc_orc":[{"+":"(s?)$","-":"[e|o]r"},"#",1,"#comment# clerc, porc,"],"h":[{"+":"h"},"s^",2],"nc_muet_fin":[{"+":"(s?)$","-":"n"},"#",1,"#comment# exceptions traitées : tous les mots terminés par *nc"],"onc_donc":[{"-":"^on|^don"},"k",1,"#comment# non exceptions traitées : onc, donc"],"psycho":[{"+":"ho","-":"psy"},"k",2,"#comment# tous les psycho quelque chose"]}],"d":[["d","aujourdhui","disole","except","dmuet","apostrophe"],{"*":[{},"d",1],"apostrophe":[{"+":"(\'|’)"},"d",2,"#comment# apostrophe"],"aujourdhui":[{"-":"aujour"},"d",1,"#comment# aujourd hui"],"d":[{"+":"d"},"d",2],"disole":[{"+":"$","-":"^"},"d",1,"#comment# exemple : d abord"],"dmuet":[{"+":"(s?)$"},"#",1,"#comment# un d suivi éventuellement d un s ex. : retards"],"except":[{"+":"(s?)$","-":"(aï|oue)"},"d",1,"#comment# aïd, caïd, oued"]}],"e":[["conj_v_ier","uient","ien","ien_2","een","except_en_1","except_en_2","_ent","clef","hier","adv_emment_fin","ment","imparfait","verbe_3_pluriel","au","avoir","monsieur","jeudi","jeu_","eur","eu","eu_accent_circ","in","eil","y","iy","ennemi","enn_debut_mot","dessus_dessous","et","cet","t_final","eclm_final","est_1","est_2","es_1","es_2","drz_final","n","adv_emment_a","femme","lemme","em_gene","nm","tclesmesdes","que_isole","que_gue_final","jtcnslemede","jean","ge","eoi","ex","ef","reqquechose","except_evr","2consonnes","abbaye","e_muet","e_caduc","e_deb"],{"*":[{},"q",1],"except_evr":[{"+":"vr"},"q",1,"#comment# chevrier, chevron, chevreuil..."],"2consonnes":[{"+":"[bcçdfghjklmnpqrstvwxz]{2}"},"e^_comp",1,"#comment# e suivi de 2 consonnes se prononce è"],"@":["","q_caduc",1],"_ent":["regle_mots_ent","a~",2,"#comment# quelques mots (adverbes ou noms) terminés par ent"],"abbaye":[{"+":"(s?)$","-":"abbay"},"#",1,"#comment# ben oui..."],"adv_emment_a":[{"+":"mment"},"a",1,"#comment# adverbe avec -emment => son [a]"],"adv_emment_fin":[{"+":"nt","-":"emm"},"a~",2,"#comment# adverbe avec -emment => se termine par le son [a~]"],"au":[{"+":"au"},"o_comp",3],"avoir":["regle_avoir","y",2],"cet":[{"+":"[t]$","-":"^c"},"e^_comp",1,"#comment# cet"],"clef":[{"+":"f","-":"cl"},"e_comp",2,"#comment# une clef"],"conj_v_ier":["regle_ient","#",3,"#comment# verbe du 1er groupe terminé par -ier conjugué à la 3ème pers du pluriel"],"dessus_dessous":[{"+":"ss(o?)us","-":"d"},"q",1,"#comment# dessus, dessous : e = e"],"drz_final":[{"+":"[drz](s?)$"},"e_comp",2,"#comment# e suivi d un d,r ou z en fin de mot done le son [e]"],"e_caduc":[{"+":"(s?)$","-":"[bcçdfghjklmnpqrstvwxzy]"},"q_caduc",1,"#comment# un e suivi éventuellement d un s et précédé d une consonne ex. : correctes"],"e_deb":[{"-":"^"},"q",1,"#comment# par défaut, un e en début de mot se prononce [q]"],"e_muet":[{"+":"(s?)$","-":"[aeiouéèêà]"},"#",1,"#comment# un e suivi éventuellement d un s et précédé d une voyelle ou d un g ex. : pie, geai"],"eclm_final":[{"+":"[clm](s?)$"},"e^_comp",1,"#comment# donne le son [e^] et le l ou le c se prononcent (ex. : miel, sec)"],"een":[{"+":"n(s?)$","-":"é"},"e~",2,"#comment# les mots qui se terminent par -éen"],"ef":[{"+":"[bf](s?)$"},"e^",1,"#comment# e suivi d un f ou d un b en fin de mot se prononce è"],"eil":[{"+":"il"},"e^_comp",1],"em_gene":[{"+":"m[bcçdfghjklmnpqrstvwxz]"},"a~",2,"#comment# em cas général => son [a~]"],"enn_debut_mot":[{"+":"nn","-":"^"},"a~",2,"#comment# enn en début de mot se prononce en"],"ennemi":[{"+":"nnemi","-":"^"},"e^_comp",1,"#comment# ennemi est l exception ou enn en début de mot se prononce èn (cf. enn_debut_mot)"],"eoi":[{"+":"oi"},"#",1,"#comment# un e suivi de oi ; ex. : asseoir"],"es_1":[{"+":"s$","-":"^"},"e^_comp",2],"es_2":[{"+":"s$","-":"@"},"e^_comp",2],"est_1":[{"+":"st$","-":"^"},"e^_comp",3],"est_2":[{"+":"st$","-":"@"},"e^_comp",3],"et":[{"+":"t$","-":"^"},"e_comp",2],"eu":[{"+":"u"},"x",2],"eu_accent_circ":[{"+":"û"},"x^",2],"eur":[{"+":"ur"},"x",2],"ex":[{"+":"x"},"e^",1,"#comment# e suivi d un x se prononce è"],"except_en_1":[{"+":"n(s?)$","-":"exam|mino|édu"},"e~",2,"#comment# exceptions des mots où le en final se prononce [e~] (héritage latin)"],"except_en_2":[{"+":"n(s?)$","-":"[ao]ï"},"e~",2,"#comment# païen, hawaïen, tolstoïen"],"femme":[{"+":"mm","-":"f"},"a",1,"#comment# femme et ses dérivés => son [a]"],"ge":[{"+":"[aouàäôâ]","-":"g"},"#",1,"#comment# un e précédé d un g et suivi d une voyelle ex. : cageot"],"hier":["regle_er","e^_comp",1,"#comment# encore des exceptions avec les mots terminés par er prononcés R"],"ien":[{"+":"n([bcçdfghjklpqrstvwxz]|$)","-":"[bcdlmrstvh]i"},"e~",2,"#comment# certains mots avec ien => son [e~]"],"ien_2":[{"+":"n([bcçdfghjklpqrstvwxz]|$)","-":"ï"},"e~",2,"#comment# certains mots avec ien => son [e~]"],"imparfait":[{"+":"nt$","-":"ai"},"verb_3p",3,"#comment# imparfait à la 3ème personne du pluriel"],"in":[{"+":"i[nm]([bcçdfghjklnmpqrstvwxz]|$)"},"e~",3,"#comment# toute succession ein eim suivie d une consonne ou d une fin de mot"],"iy":[{"+":"[iy]"},"e^_comp",2],"jean":[{"+":"an","-":"j"},"#",1,"#comment# jean"],"jeu_":[{"+":"u","-":"j"},"x",2,"#comment# tous les jeu* sauf jeudi"],"jeudi":[{"+":"udi","-":"j"},"x^",2,"#comment# jeudi"],"jtcnslemede":[{"+":"$","-":"^[jtcnslmd]"},"q",1,"#comment# je, te, me, le, se, de, ne"],"lemme":[{"+":"mm","-":"l"},"e^_comp",1,"#comment# lemme et ses dérivés => son [e^]"],"ment":["regle_ment","a~",2,"#comment# on considère que les mots terminés par -ment se prononcent [a~] sauf s il s agit d un verbe"],"monsieur":[{"+":"ur","-":"si"},"x^",2],"n":[{"+":"n[bcçdfghjklmpqrstvwxz]"},"a~",2],"nm":[{"+":"[nm]$"},"a~",2],"que_gue_final":[{"+":"(s?)$","-":"[gq]u"},"q_caduc",1,"#comment# que ou gue final"],"que_isole":[{"+":"$","-":"^qu"},"q",1,"#comment# que isolé"],"reqquechose":[{"+":"[bcçdfghjklmnpqrstvwxz](h|l|r)","-":"r"},"q",1,"#comment# re-quelque chose : le e se prononce e"],"t_final":[{"+":"[t]$"},"e^_comp",2,"#comment# donne le son [e^] et le t ne se prononce pas"],"tclesmesdes":[{"+":"s$","-":"^[tcslmd]"},"e_comp",2,"#comment# mes, tes, ces, ses, les"],"uient":[{"+":"nt$","-":"ui"},"#",3,"#comment# enfuient, appuient, fuient, ennuient, essuient"],"verbe_3_pluriel":[{"+":"nt$"},"q_caduc",1,"#comment# normalement, pratiquement tout le temps verbe à la 3eme personne du pluriel"],"y":[{"+":"y[aeiouéèêààäôâ]"},"e^_comp",1]}],"f":[["f","oeufs"],{"*":[{},"f",1],"f":[{"+":"f"},"f",2],"oeufs":[{"+":"s","-":"(oeu|œu)"},"#",1,"#comment# oeufs et boeufs"]}],"g":[["g","ao","eiy","aiguille","u_consonne","u","n","vingt","g_muet_oin","g_muet_our","g_muet_an","g_muet_fin"],{"*":[{},"g",1],"aiguille":[{"+":"u","-":"ai"},"g",1,"#comment# encore une exception : aiguille et ses dérivés"],"ao":[{"+":"a|o"},"g",1],"eiy":[{"+":"[eéèêëïiy]"},"z^_g",1,"#comment# un g suivi de e,i,y se prononce [z^]"],"g":[{"+":"g"},"g",2],"g_muet_an":[{"+":"(s?)$","-":"(s|^ét|^r)an"},"#",1,"#comment# sang, rang, étang"],"g_muet_fin":[{"-":"lon|haren"},"#",1,"#comment# pour traiter les exceptions : long, hareng"],"g_muet_oin":[{"-":"oi(n?)"},"#",1,"#comment# un g précédé de oin ou de oi ne se prononce pas ; ex. : poing, doigt"],"g_muet_our":[{"-":"ou(r)"},"#",1,"#comment# un g précédé de our ou de ou ne se prononce pas ; ex. : bourg"],"n":[{"+":"n"},"n~",2],"u":[{"+":"u"},"g_u",2],"u_consonne":[{"+":"u[bcçdfghjklmnpqrstvwxz]"},"g",1,"#comment# gu suivi d une consonne se prononce [g][y]"],"vingt":[{"+":"t","-":"vin"},"#",1,"#comment# vingt"]}],"h":[[],{"*":[{},"#",1]}],"i":[["ing","n","m","nm","prec_2cons","lldeb","vill","mill","tranquille","ill","@ill","@il","ll","ui","ient_1","ient_2","ie"],{"*":[{},"i",1],"@il":[{"+":"l(s?)$","-":"[aeou]"},"j",2,"#comment# par défaut précédé d une voyelle et suivi de l donne le son [j]"],"@ill":[{"+":"ll","-":"[aeo]"},"j",3,"#comment# par défaut précédé d une voyelle et suivi de ll donne le son [j]"],"ie":[{"+":"e(s)?$"},"i",1,"#comment# mots terminés par -ie(s|nt)"],"ient_1":["regle_ient","i",1,"#comment# règle spécifique pour différencier les verbes du premier groupe 3ème pers pluriel"],"ient_2":[{"+":"ent(s)?$"},"j",1,"#comment# si la règle précédente ne fonctionne pas"],"ill":[{"+":"ll","-":"[bcçdfghjklmnpqrstvwxz](u?)"},"i",1,"#comment# précédé éventuellement d un u et d une consonne, donne le son [i]"],"ing":[{"+":"ng$","-":"[bcçdfghjklmnpqrstvwxz]"},"i",1],"ll":[{"+":"ll"},"j",3,"#comment# par défaut avec ll donne le son [j]"],"lldeb":[{"+":"ll","-":"^"},"i",1],"m":[{"+":"m[bcçdfghjklnpqrstvwxz]"},"e~",2],"mill":[{"+":"ll","-":"m"},"i",1],"n":[{"+":"n[bcçdfghjklmpqrstvwxz]"},"e~",2],"nm":[{"+":"[n|m]$"},"e~",2],"prec_2cons":[{"-":"[ptkcbdgfv][lr]"},"i",1,"#comment# précédé de 2 consonnes (en position 3), doit apparaître comme [ij]"],"tranquille":[{"+":"ll","-":"tranqu"},"i",1],"ui":[{"+":"ent","-":"u"},"i",1,"#comment# essuient, appuient"],"vill":[{"+":"ll","-":"v"},"i",1]}],"j":[[],{"*":[{},"z^",1]}],"k":[[],{"*":[{},"k",1]}],"l":[["vill","mill","tranquille","illdeb","ill","eil","ll","excep_il","apostrophe","lisole"],{"*":[{},"l",1],"apostrophe":[{"+":"(\'|’)"},"l",2,"#comment# apostrophe"],"eil":[{"-":"e(u?)i"},"j",1,"#comment# les mots terminés en eil ou ueil => son [j]"],"excep_il":[{"+":"(s?)$","-":"fusi|outi|genti"},"#",1,"#comment# les exceptions trouvées ou le l à la fin ne se prononce pas : fusil, gentil, outil"],"ill":[{"+":"l","-":".i"},"j",2,"#comment# par défaut, ill donne le son [j]"],"illdeb":[{"+":"l","-":"^i"},"l",2,"#comment# ill en début de mot = son [l] ; exemple : illustration"],"lisole":[{"+":"$","-":"^"},"l",1,"#comment# exemple : l animal"],"ll":[{"+":"l"},"l",2,"#comment# à défaut de l application d une autre règle, ll donne le son [l]"],"mill":[{"+":"l","-":"^mi"},"l",2,"#comment# mille, million, etc. => son [l]"],"tranquille":[{"+":"l","-":"tranqui"},"l",2,"#comment# tranquille => son [l]"],"vill":[{"+":"l","-":"^vi"},"l",2,"#comment# ville, village etc. => son [l]"]}],"m":[["m","damn","tomn","misole","apostrophe"],{"*":[{},"m",1],"apostrophe":[{"+":"(\'|’)"},"m",2],"damn":[{"+":"n","-":"da"},"#",1,"#comment# regle spécifique pour damné et ses dérivés"],"m":[{"+":"m"},"m",2],"misole":[{"+":"$","-":"^"},"m",1,"#comment# exemple : m a"],"tomn":[{"+":"n","-":"to"},"#",1,"#comment# regle spécifique pour automne et ses dérivés"]}],"n":[["ing","n","ment","urent","irent","erent","ent","nisole","apostrophe"],{"*":[{},"n",1],"apostrophe":[{"+":"(\'|’)"},"n",2],"ent":[{"+":"t$","-":"e"},"verb_3p",2],"erent":[{"+":"t$","-":"ère"},"verb_3p",2,"#comment# verbes avec terminaisons en -èrent"],"ing":[{"+":"g$","-":"i"},"g~",2],"irent":[{"+":"t$","-":"ire"},"verb_3p",2,"#comment# verbes avec terminaisons en -irent"],"ment":["regle_verbe_mer","verb_3p",2,"#comment# on considère que les verbent terminés par -ment se prononcent [#]"],"n":[{"+":"n"},"n",2],"nisole":[{"+":"$","-":"^"},"n",1,"#comment# exemple : n a"],"urent":[{"+":"t$","-":"ure"},"verb_3p",2,"#comment# verbes avec terminaisons en -urent"]}],"o":[["in","oignon","i","tomn","monsieur","n","m","nm","y1","y2","u","o","oe_0","oe_1","oe_2","oe_3","voeux","oeufs","noeud","oeu_defaut","oe_defaut"],{"*":[{},"o",1],"i":[{"+":"(i|î)"},"wa",2],"in":[{"+":"i[nm]([bcçdfghjklnmpqrstvwxz]|$)"},"u",1],"m":[{"+":"m[bcçdfgjklpqrstvwxz]"},"o~",2,"#comment# toute consonne sauf le m"],"monsieur":[{"+":"nsieur","-":"m"},"q",2],"n":[{"+":"n[bcçdfgjklmpqrstvwxz]"},"o~",2],"nm":[{"+":"[nm]$"},"o~",2],"noeud":[{"+":"eud"},"x^",3,"#comment# noeud"],"o":[{"+":"o"},"o",2,"#comment# exemple : zoo"],"oe_0":[{"+":"ê"},"wa",2],"oe_1":[{"+":"e","-":"c"},"o",1,"#comment# exemple : coefficient"],"oe_2":[{"+":"e","-":"m"},"wa",2,"#comment# exemple : moelle"],"oe_3":[{"+":"e","-":"f"},"e",2,"#comment# exemple : foetus"],"oe_defaut":[{"+":"e"},"x",2,"#comment# exemple : oeil"],"oeu_defaut":[{"+":"eu"},"x",3,"#comment# exemple : oeuf"],"oeufs":[{"+":"eufs"},"x^",3,"#comment# traite oeufs et boeufs"],"oignon":[{"+":"ignon","-":"^"},"o",2],"tomn":[{"+":"mn","-":"t"},"o",1,"#comment# regle spécifique pour automne et ses dérivés"],"u":[{"+":"[uwûù]"},"u",2,"#comment# son [u] : clou, clown"],"voeux":[{"+":"eux"},"x^",3,"#comment# voeux"],"y1":[{"+":"y$"},"wa",2],"y2":[{"+":"y"},"wa",1]}],"p":[["h","oup","drap","trop","sculpt","sirop","sgalop","rps","amp","compt","bapti","sept","p"],{"*":[{},"p",1],"amp":[{"+":"$","-":"c(h?)am"},"#",1,"#comment# les exceptions avec un p muet en fin de mot : camp, champ"],"bapti":[{"+":"ti","-":"ba"},"#",1,"#comment# les exceptions avec un p muet : les mots en *bapti*"],"compt":[{"+":"t","-":"com"},"#",1,"#comment# les exceptions avec un p muet : les mots en *compt*"],"drap":[{"+":"$","-":"dra"},"#",1,"#comment# les exceptions avec un p muet en fin de mot : drap"],"h":[{"+":"h"},"f_ph",2],"oup":[{"+":"$","-":"[cl]ou"},"#",1,"#comment# les exceptions avec un p muet en fin de mot : loup, coup"],"p":[{"+":"p"},"p",2],"rps":[{"+":"s$","-":"[rm]"},"#",1,"#comment# les exceptions avec un p muet en fin de mot : corps, camp"],"sculpt":[{"+":"t","-":"scul"},"#",1,"#comment# les exceptions avec un p muet : sculpter et les mots de la même famille"],"sept":[{"+":"t(s?)$","-":"^se"},"#",1,"#comment# les exceptions avec un p muet en fin de mot : sept"],"sgalop":[{"+":"$","-":"[gs]alo"},"#",1,"#comment# les exceptions avec un p muet en fin de mot : galop"],"sirop":[{"+":"$","-":"siro"},"#",1,"#comment# les exceptions avec un p muet en fin de mot : sirop"],"trop":[{"+":"$","-":"tro"},"#",1,"#comment# les exceptions avec un p muet en fin de mot : trop"]}],"q":[["qu","k"],{"*":[{},"k",1],"k":[{"+":"u"},"k_qu",2],"qu":[{"+":"u[bcçdfgjklmnpqrstvwxz]"},"k",1]}],"r":[["monsieur","messieurs","gars","r"],{"*":[{},"r",1],"gars":[{"+":"s","-":"ga"},"#",2,"#comment# gars"],"messieurs":[{"-":"messieu"},"#",1],"monsieur":[{"-":"monsieu"},"#",1],"r":[{"+":"r"},"r",2]}],"s":[["sch","h","s_final","parasit","para","mars","s","z","sisole","smuet","apostrophe"],{"*":[{},"s",1],"@":[{},"#",1],"apostrophe":[{"+":"(\'|’)"},"s",2,"#comment# apostrophe"],"h":[{"+":"h"},"s^",2],"mars":[{"+":"$","-":"mar"},"s",1,"#comment# mars"],"para":[{"-":"para"},"s",1,"#comment# para quelque chose (parasol, parasismique, ...)"],"parasit":[{"+":"it","-":"para"},"z_s",1,"#comment# parasit*"],"s":[{"+":"s"},"s",2,"#comment# un s suivi d un autre s se prononce [s]"],"s_final":["regle_s_final","s",1,"#comment# quelques mots terminés par -us, -is, -os, -as"],"sch":[{"+":"ch"},"s^",3,"#comment# schlem"],"sisole":[{"+":"$","-":"^"},"s",1,"#comment# exemple : s approche"],"smuet":[{"+":"$","-":"(e?)"},"#",1,"#comment# un s en fin de mot éventuellement précédé d un e ex. : correctes"],"z":[{"+":"[aeiyouéèàüûùëöêîô]","-":"[aeiyouéèàüûùëöêîô]"},"z_s",1,"#comment# un s entre 2 voyelles se prononce [z]"]}],"t":[["t","tisole","except_tien","_tien","cratie","vingt","tion","ourt","_inct","_spect","_ct","_est","t_final","tmuet","apostrophe"],{"*":[{},"t",1],"@":[{},"#",1],"_ct":[{"+":"(s?)$","-":"c"},"t",1,"#comment# tous les autres mots terminés par -ct"],"_est":[{"+":"(s?)$","-":"es"},"t",1,"#comment# test, ouest, brest, west, zest, lest"],"_inct":[{"+":"(s?)$","-":"inc"},"#",1,"#comment# instinct, succinct, distinct"],"_spect":[{"+":"(s?)$","-":"spec"},"#",1,"#comment# respect, suspect, aspect"],"_tien":[{"+":"ien"},"s_t",1],"apostrophe":[{"+":"(\'|’)"},"t",2,"#comment# apostrophe"],"cratie":[{"+":"ie","-":"cra"},"s_t",1],"except_tien":["regle_tien","t",1,"#comment# quelques mots où tien se prononce [t]"],"ourt":[{"+":"$","-":"(a|h|g)our"},"t",1,"#comment# exemple : yaourt, yoghourt, yogourt"],"t":[{"+":"t"},"t",2],"t_final":["regle_t_final","t",1,"#comment# quelques mots où le t final se prononce"],"tion":[{"+":"ion"},"s_t",1],"tisole":[{"+":"$","-":"^"},"t",1,"#comment# exemple : demande-t-il"],"tmuet":[{"+":"(s?)$"},"#",1,"#comment# un t suivi éventuellement d un s ex. : marrants"],"vingt":[{"+":"$","-":"ving"},"t",1,"#comment# vingt mais pas vingts"]}],"u":[["um","n","nm","ueil"],{"*":[{},"y",1],"n":[{"+":"n[bcçdfghjklmpqrstvwxz]"},"x~",2],"nm":[{"+":"[nm]$"},"x~",2],"ueil":[{"+":"eil"},"x",2,"#comment# mots terminés en ueil => son [x^]"],"um":[{"+":"m$","-":"[^aefo]"},"o",1]}],"v":[[],{"*":[{},"v",1]}],"w":[["wurt","wisig","wag","wa","wi"],{"*":[{},"w",1],"wa":[{"+":"a"},"wa",2,"#comment# watt, wapiti, etc."],"wag":[{"+":"ag"},"v",1,"#comment# wagons et wagnérien"],"wi":[{"+":"i"},"u",1,"#comment# kiwi"],"wisig":[{"+":"isig"},"v",1,"#comment# wisigoth"],"wurt":[{"+":"urt"},"v",1,"#comment# saucisse"]}],"x":[["six_dix","gz_1","gz_2","gz_3","gz_4","gz_5","_aeox","fix","_ix"],{"*":[{},"ks",1],"@":[{},"#",1],"_aeox":[{"-":"[aeo]"},"ks",1],"_ix":[{"-":"(remi|obéli|astéri|héli|phéni|féli)"},"ks",1],"fix":[{"-":"fi"},"ks",1],"gz_1":[{"+":"[aeiouéèàüëöêîôûù]","-":"^"},"gz",1,"#comment# mots qui commencent par un x suivi d une voyelle"],"gz_2":[{"+":"[aeiouéèàüëöêîôûù]","-":"^(h?)e"},"gz",1,"#comment# mots qui commencent par un ex ou hex suivi d une voyelle"],"gz_3":[{"+":"[aeiouéèàüëöêîôûù]","-":"^coe"},"gz",1,"#comment# mots qui commencent par un coex suivi d une voyelle"],"gz_4":[{"+":"[aeiouéèàüëöêîôûù]","-":"^ine"},"gz",1,"#comment# mots qui commencent par un inex suivi d une voyelle"],"gz_5":[{"+":"[aeiouéèàüëöêîôûù]","-":"^(p?)rée"},"gz",1,"#comment# mots qui commencent par un réex ou préex suivi d une voyelle"],"six_dix":[{"-":"(s|d)i"},"s_x",1]}],"y":[["m","n","nm","abbaye","y_voyelle"],{"*":[{},"i",1],"abbaye":[{"+":"e","-":"abba"},"i",1,"#comment# abbaye... bien irrégulier"],"m":[{"+":"m[mpb]"},"e~",2],"n":[{"+":"n[bcçdfghjklmpqrstvwxz]"},"e~",2],"nm":[{"+":"[n|m]$"},"e~",2],"y_voyelle":[{"+":"[aeiouéèàüëöêîôûù]"},"j",1,"#comment# y suivi d une voyelle donne [j]"]}],"z":[["raz_riz"],{"*":[{},"z",1],"@":[{},"z",1],"raz_riz":[{"+":"$","-":"^r[ai]"},"#",1,"#comment# raz et riz : z = #"]}],"à":[[],{"*":[{},"a",1]}],"â":[[],{"*":[{},"a",1]}],"ç":[[],{"*":[{},"s",1]}],"è":[[],{"*":[{},"e^",1]}],"é":[[],{"*":[{},"e",1]}],"ê":[[],{"*":[{},"e^",1]}],"ë":[[],{"*":[{},"e^",1]}],"î":[[],{"*":[{},"i",1]}],"ï":[["thai","aie"],{"*":[{},"i",1],"aie":[{"+":"e","-":"[ao]"},"j",1,"#comment# païen et autres"],"thai":[{"-":"t(h?)a"},"j",1,"#comment# taï, thaï et dérivés"]}],"ô":[[],{"*":[{},"o",1]}],"ö":[[],{"*":[{},"o",1]}],"ù":[[],{"*":[{},"y",1]}],"û":[[],{"*":[{},"y",1]}],"œ":[["voeux","oeufs","noeud"],{"*":[{"+":"u"},"x^",2],"noeud":[{"+":"ud"},"x^",2,"#comment# noeud"],"oeufs":[{"+":"ufs"},"x^",2,"#comment# traite oeufs et boeufs"],"voeux":[{"+":"ux"},"x^",2,"#comment# voeux"]}]}');
        this.verbes_ier = JSON.parse('["affilier","allier","allier","amnistier","amplifier","anesthesier","apparier","approprier","apprecier","asphyxier","associer","atrophier","authentifier","autographier","autopsier","balbutier","bonifier","beatifier","beneficier","betifier","calligraphier","calomnier","carier","cartographier","certifier","charrier","chier","choregraphier","chosifier","chatier","clarifier","classifier","cocufier","codifier","colorier","communier","conchier","concilier","confier","congedier","contrarier","copier","crier","crucifier","dactylographier","differencier","disgracier","disqualifier","dissocier","distancier","diversifier","domicilier","decrier","dedier","defier","deifier","delier","demarier","demultiplier","demystifier","denazifier","denier","deplier","deprecier","dequalifier","devier","envier","estropier","excommunier","exemplifier","exfolier","expatrier","expier","exproprier","expedier","extasier","falsifier","fier","fluidifier","fortifier","frigorifier","fructifier","gazeifier","glorifier","gracier","gratifier","horrifier","humidifier","humilier","identifier","incendier","ingenier","initier","injurier","intensifier","inventorier","irradier","justifier","licencier","lier","liquefier","lubrifier","magnifier","maleficier","manier","marier","mendier","modifier","momifier","mortifier","multiplier","mystifier","mythifier","mefier","nier","notifier","negocier","obvier","officier","opacifier","orthographier","oublier","pacifier","palinodier","pallier","parier","parodier","personnifier","photocopier","photographier","plagier","planifier","plastifier","plier","polycopier","pontifier","prier","privilegier","psalmodier","publier","purifier","putrefier","pepier","petrifier","qualifier","quantifier","radier","radiographier","rallier","ramifier","rapatrier","rarefier","rassasier","ratifier","razzier","recopier","rectifier","relier","remanier","remarier","remercier","remedier","renier","renegocier","replier","republier","requalifier","revivifier","reverifier","rigidifier","reconcilier","recrier","reexpedier","refugier","repertorier","repudier","resilier","reunifier","reedifier","reetudier","sacrifier","salarier","sanctifier","scier","signifier","simplifier","skier","solidifier","soucier","spolier","specifier","statufier","strier","stupefier","supplicier","supplier","serier","terrifier","tonifier","trier","tumefier","typographier","telegraphier","unifier","varier","versifier","vicier","vitrifier","vivifier","verifier","echographier","ecrier","edifier","electrifier","emulsifier","epier","etudier"]');
        this.mots_ent = JSON.parse('["absent","abstinent","accent","accident","adhérent","adjacent","adolescent","afférent","agent","ambivalent","antécédent","apparent","arborescent","ardent","ardent","argent","arpent","astringent","auvent","avent","cent","chiendent","client","coefficient","cohérent","dent","différent","diligent","dissident","divergent","dolent","décadent","décent","déficient","déférent","déliquescent","détergent","excipient","fervent","flatulent","fluorescent","fréquent","féculent","gent","gradient","grandiloquent","immanent","imminent","impatient","impertinent","impotent","imprudent","impudent","impénitent","incandescent","incident","incohérent","incompétent","inconscient","inconséquent","incontinent","inconvénient","indifférent","indigent","indolent","indulgent","indécent","ingrédient","inhérent","inintelligent","innocent","insolent","intelligent","interférent","intermittent","iridescent","lactescent","latent","lent","luminescent","malcontent","mécontent","occident","omnipotent","omniprésent","omniscient","onguent","opalescent","opulent","orient","paravent","parent","patent","patient","permanent","pertinent","phosphorescent","polyvalent","pourcent","proéminent","prudent","précédent","présent","prévalent","pschent","purulent","putrescent","pénitent","quotient","relent","récent","récipient","récurrent","référent","régent","rémanent","réticent","sanguinolent","sergent","serpent","somnolent","souvent","spumescent","strident","subconscient","subséquent","succulent","tangent","torrent","transparent","trident","truculent","tumescent","turbulent","turgescent","urgent","vent","ventripotent","violent","virulent","effervescent","efficient","effluent","engoulevent","entregent","escient","event","excédent","expédient","éloquent","éminent","émollient","évanescent","évent"]');
        this.verbes_enter = JSON.parse('["absenter","accidenter","agrémenter","alimenter","apparenter","cimenter","contenter","complimenter","bonimenter","documenter","patienter","parlementer","ornementer","supplémenter","argenter","éventer","supplémenter","tourmenter","violenter","arpenter","serpenter","coefficienter","argumenter","présenter"]');
        this.verbes_mer = JSON.parse('["abimer","acclamer","accoutumer","affamer","affirmer","aimer","alarmer","allumer","amalgamer","animer","armer","arrimer","assommer","assumer","blasphemer","blamer","bramer","brimer","calmer","camer","carmer","charmer","chloroformer","chomer","clamer","comprimer","confirmer","conformer","consommer","consumer","costumer","cramer","cremer","damer","diffamer","diplomer","decimer","declamer","decomprimer","deformer","degommer","denommer","deplumer","deprimer","deprogrammer","desaccoutumer","desarmer","desinformer","embaumer","embrumer","empaumer","enfermer","enflammer","enfumer","enrhumer","entamer","enthousiasmer","entraimer","envenimer","escrimer","estimer","exclamer","exhumer","exprimer","fantasmer","fermer","filmer","flemmer","former","frimer","fumer","gendarmer","germer","gommer","grammer","grimer","groumer","humer","imprimer","infirmer","informer","inhumer","intimer","lamer","limer","legitimer","mimer","mesestimer","nommer","opprimer","palmer","parfumer","parsemer","paumer","plumer","pommer","primer","proclamer","programmer","preformer","prenommer","presumer","pamer","perimer","rallumer","ramer","ranimer","refermer","reformer","refumer","remplumer","renfermer","renommer","rentamer","reprogrammer","ressemer","retransformer","rimer","rythmer","reaccoutumer","reaffirmer","reanimer","rearmer","reassumer","reclamer","reformer","reimprimer","reprimer","resumer","retamer","semer","slalomer","sommer","sublimer","supprimer","surestimer","surnommer","tramer","transformer","trimer","zoomer","ecremer","ecumer","elimer"]');
        this.exceptions_final_er = JSON.parse('["amer","cher","hier","mer","coroner","charter","cracker","hiver","chester","doppler","cascher","bulldozer","cancer","carter","geyser","cocker","pullover","alter","aster","fer","ver","diver","perver","enfer","traver","univer","cuiller","container","cutter","révolver","super","master","enver"]');
        this.possibles_nc_ai_final = JSON.parse('["balai", "brai", "chai", "déblai", "délai", "essai", "frai", "geai", "lai", "mai", "minerai", "papegai", "quai", "rai", "remblai"]');
        this.possibles_avoir = JSON.parse('["eu", "eue", "eues", "eus", "eut", "eûmes", "eûtes", "eurent", "eusse", "eusses", "eût", "eussions", "eussiez", "eussent"]');
        this.mots_s_final = JSON.parse('["abribus","airbus","autobus","bibliobus","bus","nimbus","gibus","microbus","minibus","mortibus","omnibus","oribus","pédibus","quibus","rasibus","rébus","syllabus","trolleybus","virus","antivirus","anus","asparagus","médius","autofocus","focus","benedictus","bonus","campus","cirrus","citrus","collapsus","consensus","corpus","crochus","crocus","crésus","cubitus","humérus","diplodocus","eucalyptus","erectus","hypothalamus","mordicus","mucus","stratus","nimbostratus","nodus","modus","opus","ours","papyrus","plexus","plus","processus","prospectus","lapsus","prunus","quitus","rétrovirus","sanctus","sinus","solidus","liquidus","stimulus","stradivarius","terminus","tonus","tumulus","utérus","versus","détritus","ratus","couscous","burnous","tous","anis","bis","anubis","albatros","albinos","calvados","craignos","mérinos","rhinocéros","tranquillos","tétanos","os","alias","atlas","hélas","madras","sensas","tapas","trias","vasistas","hypocras","gambas","as","biceps","quadriceps","chips","relaps","forceps","schnaps","laps","oups","triceps","princeps","tricératops"]');
        this.mots_t_final = JSON.parse('["accessit","cet","but","diktat","kumquat","prurit","affidavit","dot","rut","audit","exeat","magnificat","satisfecit","azimut","exit","mat","scorbut","brut","fiat","mazout","sinciput","cajeput","granit","net","internet","transat","sept","chut","huit","obit","transit","coït","incipit","occiput","ut","comput","introït","pat","zut","déficit","inuit","prétérit","gadget","kilt","kit","scout","fret"]');
        this.exceptions_final_tien = JSON.parse(' ["chrétien", "entretien", "kantien", "proustien", "soutien"]');
        this.exceptions_er_final = JSON.parse('["amer","cher","hier","mer","coroner","charter","cracker","hiver","chester","doppler","cascher","bulldozer","cancer","carter","geyser","cocker","pullover","alter","aster","fer","ver","diver","perver","enfer","traver","univer","cuiller","container","cutter","révolver","super","master","enver"]');
        this.exceptions_en_final = JSON.parse(' ["abdomen", "dolmen",  "gentlemen",  "golden",  "pollen",  "spécimen",  "zen"]');
    }
    LireCouleurEngine.prototype.regle_ient = function(mot, pos_mot) {
        if (mot.slice(-5).match(/[bcçdfghjklnmpqrstvwxz]ient/) === null || pos_mot < mot.length - 4) {
            return false;
        }
        var pseudo_infinitif = mot.substring(0, mot.length - 2) + "r";
        if (this.verbes_ier.indexOf(pseudo_infinitif) >= 0) {
            return true;
        }
        pseudo_infinitif = chaine_sans_accent(mot).substring(0, mot.length - 2) + "r";
        if (pseudo_infinitif.length > 1 && pseudo_infinitif[1] == "@") {
            pseudo_infinitif = pseudo_infinitif.slice(2);
        }
        return this.verbes_ier.indexOf(pseudo_infinitif) >= 0;
    };
    LireCouleurEngine.prototype.regle_mots_ent = function(mot, pos_mot) {
        if (mot.match(/^[bcdfghjklmnpqrstvwxz]ent(s?)$/) !== null) {
            return true;
        }
        var comparateur = mot;
        if (mot[mot.length - 1] == "s") {
            comparateur = mot.substring(0, mot.length - 1);
        }
        if (pos_mot + 2 < comparateur.length) {
            return false;
        }
        if (comparateur.length > 1 && comparateur[1] == "@") {
            comparateur = comparateur.slice(2);
        }
        if (this.mots_ent.indexOf(comparateur) >= 0) {
            return true;
        }
        var pseudo_verbe = comparateur + "er";
        return this.verbes_enter.indexOf(pseudo_verbe) >= 0;
    };
    LireCouleurEngine.prototype.regle_ment = function(mot, pos_mot) {
        if (mot.slice(-4).match(/ment/) === null || pos_mot < mot.length - 3) {
            return false;
        }
        var pseudo_infinitif = chaine_sans_accent(mot).substring(0, mot.length - 2) + "r";
        if (pseudo_infinitif.length > 1 && pseudo_infinitif[1] == "@") {
            pseudo_infinitif = pseudo_infinitif.slice(2);
        }
        if (this.verbes_mer.indexOf(pseudo_infinitif) > -1) {
            return false;
        }
        return mot.slice(-7) !== "dorment";
    };
    LireCouleurEngine.prototype.regle_verbe_mer = function(mot, pos_mot) {
        if (mot.slice(-4).match(/ment/) === null || pos_mot < mot.length - 3) {
            return false;
        }
        return !this.regle_ment(mot, pos_mot);
    };
    LireCouleurEngine.prototype.regle_er = function(mot, pos_mot) {
        var m_sing = mot;
        if (mot[mot.length - 1] == "s") {
            m_sing = mot.substring(0, mot.length - 1);
        }
        if (m_sing.length > 1 && m_sing[1] == "@") {
            m_sing = m_sing.slice(2);
        }
        if (mot.slice(-4).match(/er/) === null || pos_mot < mot.length - 2) {
            return false;
        }
        return this.exceptions_final_er.indexOf(m_sing) > -1;
    };
    LireCouleurEngine.prototype.regle_nc_ai_final = function(mot, pos_mot) {
        var m_seul = mot;
        if (m_seul.length > 1 && m_seul[1] == "@") {
            m_seul = m_seul.slice(2);
        }
        if (this.possibles_nc_ai_final.indexOf(m_seul) >= 0) {
            return pos_mot == mot.length - 1;
        }
        return false;
    };
    LireCouleurEngine.prototype.regle_avoir = function(mot, pos_mot) {
        if (this.possibles_avoir.indexOf(mot) >= 0) {
            return pos_mot < 2;
        }
        return false;
    };
    LireCouleurEngine.prototype.regle_s_final = function(mot, pos_mot) {
        var m_seul = mot;
        if (m_seul.length > 1 && m_seul[1] == "@") {
            m_seul = m_seul.slice(2);
        }
        return this.mots_s_final.indexOf(m_seul) >= 0;
    };
    LireCouleurEngine.prototype.regle_t_final = function(mot, pos_mot) {
        var m_sing = mot;
        if (mot[mot.length - 1] == "s") {
            m_sing = mot.substring(0, mot.length - 1);
        }
        if (m_sing.length > 1 && m_sing[1] == "@") {
            m_sing = m_sing.slice(2);
        }
        return this.mots_t_final.indexOf(m_sing) > -1;
    };
    LireCouleurEngine.prototype.regle_en_final = function(mot, pos_mot) {
        var m_sing = mot;
        if (mot[mot.length - 1] == "s") {
            m_sing = mot.substring(0, mot.length - 1);
        }
        if (m_sing.length > 1 && m_sing[1] == "@") {
            m_sing = m_sing.slice(2);
        }
        return this.exceptions_en_final.indexOf(m_sing) > -1;
    };
    LireCouleurEngine.prototype.regle_tien = function(mot, pos_mot) {
        var m_sing = mot;
        if (m_sing[mot.length - 1] == "s") {
            m_sing = mot.substring(0, mot.length - 1);
        }
        if (m_sing.slice(-4).match(/tien/) === null || pos_mot < m_sing.length - 4) {
            return false;
        }
        return this.exceptions_final_tien.indexOf(m_sing) > -1;
    };
    LireCouleurEngine.prototype.regle_er = function(mot, pos_mot) {
        var m_sing = mot;
        if (mot[mot.length - 1] == "s") {
            m_sing = mot.substring(0, mot.length - 1);
        }
        if (m_sing.length > 1 && m_sing[1] == "@") {
            m_sing = m_sing.slice(2);
        }
        if (mot.slice(-4).match(/er/) === null || pos_mot < mot.length - 2) {
            return false;
        }
        return this.exceptions_er_final.indexOf(m_sing) > -1;
    };
    LireCouleurEngine.prototype.teste_regle = function(nom_regle, cle, mot, pos_mot) {
        if (typeof cle === "string" || cle instanceof String) {
            var res = this[cle](mot, pos_mot);
            return this[cle](mot, pos_mot);
        }
        var trouve_s = true;
        var trouve_p = true;
        if (typeof cle["+"] !== "undefined") {
            if (typeof cle["+"] === "string" || cle["+"] instanceof String) {
                cle["+"] = new RegExp(cle["+"]);
            }
            var res = cle["+"].exec(mot.slice(pos_mot));
            trouve_s = res !== null && res.index == 0;
        }
        if (typeof cle["-"] !== "undefined") {
            if (typeof cle["-"] === "string" || cle["-"] instanceof String) {
                cle["-"] = new RegExp(cle["-"]);
            }
            trouve_p = false;
            if (cle["-"].source[0] == "^") {
                if (cle["-"].source.length == 1) {
                    trouve_p = pos_mot == 1;
                } else {
                    var res = cle["-"].exec(mot.substring(0, pos_mot - 1));
                    if (res !== null) {
                        trouve_p = res[0].length == pos_mot - 1;
                    }
                }
            } else {
                var k = pos_mot - 2;
                while (k > -1 && !trouve_p) {
                    var res = cle["-"].exec(mot.substring(k, pos_mot - 1));
                    if (res !== null) {
                        trouve_p = res[0].length == res.input.length;
                    }
                    k -= 1;
                }
            }
        }
        return trouve_p & trouve_s;
    };
    LireCouleurEngine.prototype.post_traitement_o_ouvert_ferme = function(pp) {
        if (pp.constructor !== Array || pp.length == 1) {
            return pp;
        }
        if (pp.filter((function(phon, index, array) {
            return phon.phoneme == "o";
        })) > 0) {
            return pp;
        }
        var mots_osse = JSON.parse('["cabosse", "carabosse", "carrosse", "colosse", "molosse", "cosse", "crosse", "bosse", "brosse", "rhinocéros", "désosse", "fosse", "gosse", "molosse", "écosse", "rosse", "panosse"]');
        var npp = clone_tableau(pp);
        while (npp.length > 0 && npp[npp.length - 1].phoneme == "#") {
            npp.pop();
        }
        var mot = "";
        npp.forEach((function(element, index, array) {
            mot += element.lettres;
        }));
        if (mots_osse.indexOf(mot) > -1) {
            pp.forEach((function(element, index, array) {
                if (element.phoneme == "o") {
                    pp[index].phoneme = "o_ouvert";
                }
            }));
            return pp;
        }
        var consonnes_syllabe_fermee = [ "p", "k", "b", "d", "g", "f", "f_ph", "s^", "l", "r", "m", "n" ];
        npp.forEach((function(element, i_ph, array) {
            if (element.phoneme == "o") {
                if (i_ph == npp.length - 1) {
                    return pp;
                }
                if (element.lettres != "ô") {
                    var cas1 = i_ph == npp.length - 3 && consonnes_syllabe_fermee.indexOf(pp[i_ph + 1].phoneme) > -1 && pp[i_ph + 2].phoneme == "q_caduc";
                    var cas2 = i_ph < pp.length - 1 && [ "r", "z^_g", "v" ].indexOf(pp[i_ph + 1].phoneme) > -1;
                    var cas3 = i_ph < pp.length - 2 && syllaphon["c"].indexOf(pp[i_ph + 1].phoneme) > -1 && syllaphon["c"].indexOf(pp[i_ph + 2].phoneme) > -1;
                    if (cas1 || cas2 || cas3) {
                        pp[i_ph].phoneme = "o_ouvert";
                    }
                }
            }
        }));
        return pp;
    };
    LireCouleurEngine.prototype.post_traitement_yod = function(pp) {
        if (pp.constructor !== Array || pp.length == 1) {
            return pp;
        }
        if (pp.filter((function(phon, index, array) {
            return [ "j", "i" ].indexOf(phon.phoneme) >= 0;
        })) > 0) {
            return pp;
        }
        var phon_suivant = [ "a", "a~", "e", "e^", "e_comp", "e^_comp", "o", "o_comp", "o~", "e~", "x", "x^", "u" ];
        pp.forEach((function(element, i_ph, array) {
            if ([ "j", "i" ].indexOf(element.phoneme) >= 0) {
                if (i_ph == pp.length - 1) {
                    return pp;
                }
                if (phon_suivant.indexOf(pp[i_ph + 1].phoneme) > -1) {
                    pp[i_ph].phoneme = "j_" + pp[i_ph + 1].phoneme;
                    pp[i_ph].lettres += pp[i_ph + 1].lettres;
                    pp.splice(i_ph + 1, 1);
                }
            }
        }));
        return pp;
    };
    LireCouleurEngine.prototype.post_traitement_e_ouvert_ferme = function(pp) {
        if (pp.constructor !== Array || pp.length < 2) {
            return pp;
        }
        if (pp.filter((function(phon, index, array) {
            return phon.phoneme == "x";
        })) > 0) {
            return pp;
        }
        var lpp = pp.length - 1;
        while (lpp > 0 && pp[lpp].phoneme == "#") {
            lpp -= 1;
        }
        var i_ph = pp.map((function(phon) {
            return phon.phoneme;
        })).lastIndexOf("x");
        if (i_ph < lpp - 2) {
            return pp;
        }
        if (i_ph == lpp) {
            pp[i_ph].phoneme = "x^";
            return pp;
        }
        var consonnes_son_eu_ferme = [ "z", "z_s", "t" ];
        if (consonnes_son_eu_ferme.indexOf(pp[i_ph + 1].phoneme) > -1 && pp[lpp].phoneme == "q_caduc") {
            pp[i_ph].phoneme = "x^";
        }
        return pp;
    };
    LireCouleurEngine.prototype.extrairePhonemes = function(mot, lecteur_deb, para, p_para) {
        var p_mot = 0;
        var codage = new Array;
        var phoneme, pas, lettre;
        var trouve, i, k;
        var np_para = p_para;
        var motmin = mot.toLowerCase();
        if (typeof para === "undefined") {
            para = mot;
        }
        if (typeof p_para === "undefined") {
            np_para = 0;
        }
        while (p_mot < mot.length) {
            lettre = motmin[p_mot];
            trouve = false;
            if (lettre in this.autom) {
                var aut = this.autom[lettre][1];
                i = 0;
                while (!trouve && i < this.autom[lettre][0].length) {
                    k = this.autom[lettre][0][i];
                    if (this.teste_regle(k, aut[k][0], motmin, p_mot + 1)) {
                        phoneme = aut[k][1];
                        pas = aut[k][2];
                        codage.push(new LCPhoneme(phoneme, para.substring(np_para, np_para + pas)));
                        p_mot += pas;
                        np_para += pas;
                        trouve = true;
                    }
                    i += 1;
                }
                if (!trouve && p_mot == mot.length - 1 && aut.hasOwnProperty("@")) {
                    if (p_mot == mot.length - 1) {
                        phoneme = aut["@"][1];
                        pas = 1;
                        codage.push(new LCPhoneme(phoneme, lettre));
                        trouve = true;
                        p_mot += 1;
                        np_para += 1;
                    }
                }
                if (!trouve) {
                    try {
                        phoneme = aut["*"][1];
                        pas = aut["*"][2];
                        codage.push(new LCPhoneme(phoneme, para.substring(np_para, np_para + pas)));
                        np_para += pas;
                        p_mot += pas;
                    } catch (e) {
                        codage.push(new LCPhoneme(null, lettre));
                        np_para += 1;
                        p_mot += 1;
                    }
                }
            } else {
                codage.push(new LCPhoneme(null, lettre));
                p_mot += 1;
                np_para += 1;
            }
        }
        if (typeof lecteur_deb !== "undefined" && !lecteur_deb) {
            codage = this.post_traitement_yod(codage);
        }
        codage = this.post_traitement_e_ouvert_ferme(codage);
        return codage;
    };
    LireCouleurEngine.prototype.extraireSyllabes = function(phonemes, std_lc, oral_ecrit) {
        var i, j, k;
        var phon, phon1, phon2;
        if (typeof std_lc === "undefined") {
            std_lc = "std";
        }
        if (typeof oral_ecrit === "undefined") {
            oral_ecrit = "ecrit";
        }
        var nb_phon = phonemes.length;
        if (nb_phon < 2) {
            var syll = new LCSyllabe;
            syll.ajoutePhonemes(phonemes);
            return [ syll ];
        }
        var nphonemes = new Array;
        if (std_lc == "std") {
            for (i = 0; i < nb_phon; i++) {
                var phon = phonemes[i];
                if (phon.estConsonneRedoublee()) {
                    phon.dedoublerConsonnes();
                    nphonemes.push(phon);
                    nphonemes.push(phon);
                } else {
                    nphonemes.push(phon);
                }
            }
        } else {
            nphonemes = clone_tableau(phonemes);
        }
        var nb_phon = nphonemes.length;
        var sylph = new Array;
        for (i = 0; i < nb_phon; i++) {
            phon = nphonemes[i];
            if (phon.estPhoneme()) {
                if (phon.estUneVoyelle()) {
                    sylph.push([ "v", [ i ] ]);
                } else if (phon.estSemiConsonne()) {
                    sylph.push([ "v", [ i ] ]);
                } else if (phon.estUneConsonne()) {
                    sylph.push([ "c", [ i ] ]);
                } else if (phon.estSemiVoyelle()) {
                    sylph.push([ "s", [ i ] ]);
                } else {
                    sylph.push([ "#", [ i ] ]);
                }
            }
        }
        i = 0;
        while (i < sylph.length - 1) {
            if (sylph[i][0] == "c" && sylph[i + 1][0] == "c") {
                phon0 = nphonemes[sylph[i][1][0]];
                phon1 = nphonemes[sylph[i + 1][1][0]];
                if ((phon1.phoneme == "l" || phon1.phoneme == "r") && [ "b", "k", "p", "t", "g", "d", "f", "v" ].indexOf(phon0.phoneme) >= 0) {
                    sylph[i][1].push.apply(sylph[i][1], sylph[i + 1][1]);
                    sylph.splice(i + 1, 1);
                }
            }
            i += 1;
        }
        i = 0;
        while (i < sylph.length - 1) {
            if (sylph[i][0] == "v" && sylph[i + 1][0] == "v") {
                phon1 = nphonemes[sylph[i][1][0]];
                phon2 = nphonemes[sylph[i + 1][1][0]];
                if (phon1.phoneme == "y" && phon2.phoneme == "i" || phon1.phoneme == "u" && [ "i", "e~", "o~" ].indexOf(phon2.phoneme) >= 0) {
                    sylph[i][1].push.apply(sylph[i][1], sylph[i + 1][1]);
                    sylph.splice(i + 1, 1);
                }
            }
            i += 1;
        }
        i = 0;
        while (i < sylph.length - 1) {
            if (sylph[i + 1][0] == "#") {
                sylph[i][1].push.apply(sylph[i][1], sylph[i + 1][1]);
                sylph.splice(i + 1, 1);
            }
            i += 1;
        }
        sylls = new Array;
        var nb_sylph = sylph.length;
        i = j = 0;
        while (i < nb_sylph) {
            j = i;
            while (i < nb_sylph && sylph[i][0] != "v") {
                i += 1;
            }
            var cur_syl = new LCSyllabe(nphonemes);
            if (i < nb_sylph && sylph[i][0] == "v") {
                i += 1;
                for (k = j; k < i; k++) {
                    cur_syl.ajoutePhonemes(sylph[k][1], nphonemes);
                }
                j = i;
                sylls.push(cur_syl);
            }
            if (i + 1 < nb_sylph) {
                var lettre1 = nphonemes[sylph[i][1][sylph[i][1].length - 1]].lettres;
                var lettre2 = nphonemes[sylph[i + 1][1][0]].lettres[0];
                lettre1 = lettre1[lettre1.length - 1];
                if ("bcdfghjklmnpqrstvwxzç".indexOf(lettre1) > -1 && "bcdfghjklmnpqrstvwxzç".indexOf(lettre2) > -1) {
                    cur_syl.ajoutePhonemes(sylph[i][1], nphonemes);
                    i += 1;
                    j = i;
                }
            }
        }
        if (sylls.length == 0) {
            var syll = new LCSyllabe;
            syll.ajoutePhonemes(phonemes);
            return [ syll ];
        }
        for (k = j; k < nb_sylph; k++) {
            sylls[sylls.length - 1].ajoutePhonemes(sylph[k][1], nphonemes);
        }
        if (oral_ecrit == "oral" && sylls.length > 1) {
            var derniereSyllabe = sylls[sylls.length - 1];
            k = derniereSyllabe.phonemes.length - 1;
            while (k > 0 && [ "#", "verb_3p" ].indexOf(derniereSyllabe.phonemes[k].phoneme) >= 0) {
                k -= 1;
            }
            if (derniereSyllabe.phonemes[k].phoneme == "q_caduc") {
                sylls.pop();
                sylls[sylls.length - 1].phonemes.push.apply(sylls[sylls.length - 1].phonemes, derniereSyllabe.phonemes);
            }
        }
        return sylls;
    };
    const LireCouleur = new LireCouleurEngine;
    function isArray(myobj) {
        return myobj.constructor === Array;
    }
    function isString(myobj) {
        return myobj.constructor === String;
    }
    function txtStyle(rule) {
        STYLE_CORRESPONDANCE = {
            color: function(val) {
                return `color: ${val}; `;
            },
            height: function(val) {
                return `font-size: ${val}px; `;
            },
            page_width: function(val) {
                return `max-width:${val}rem;`;
            },
            weight: function(val) {
                if (val != 100) return `font-weight: ${val}; `;
            },
            bold: function(val) {
                if (val) return `font-weight: bold; `;
            },
            stroke: function(val) {
                if (val) return `font-weight: bold; -webkit-text-stroke: 0.05em gray; `;
            },
            underline: function(val) {
                if (val) return `text-decoration: underline; `;
            },
            highlight: function(val) {
                if (val != "#ffffff") return `--highlight: ${val}; `;
            },
            background: function(val) {
                if (val != "#ffffff") return `background-color: ${val}; `;
            },
            shadow: function(val) {
                if (val) return `text-shadow: 1px 1px 1px black, 0 0 0.5em gray, 0 0 0.2em gray;`;
            },
            word_spacing: function(val) {
                if (val) return `word-spacing: 1em; `;
            },
            emphasis: function(val) {
                return `font-style: italic; `;
            },
            italic: function(val) {
                if (val) return `font-style: italic; `;
            },
            scale_width: function(val) {
                return `letter-spacing: ${val * .01}px; word-spacing: 0.3em;`;
            },
            font_name: function(val) {
                if (val.trim().length > 0) return `font-family: '${val}'; `;
            },
            font_family: function(val) {
                if (val.trim().length > 0) return `font-family: '${val}'; `;
            },
            line_spacing: function(val) {
                return `line-height: ${val * .01}; `;
            }
        };
        let propStr = "";
        for (let element in rule) {
            let val = rule[element];
            if (typeof STYLE_CORRESPONDANCE[element] === "function") {
                let vs = STYLE_CORRESPONDANCE[element](rule[element]);
                if (typeof vs !== "undefined") propStr += vs;
            }
        }
        return propStr;
    }
    class FunctionLC6 {
        static TEXTE=0;
        static MOT=1;
        static SYLLABE=2;
        static PHONEME=3;
        static LETTRE=4;
        constructor(struc) {
            this.name = struc.function;
            this.styles = new Array;
            this.mode = "style";
            if (struc.hasOwnProperty("format")) {
                if (isArray(struc.format)) {
                    for (let i = 0; i < struc.format.length; i++) {
                        this.styles.push(txtStyle(struc.format[i]));
                    }
                } else {
                    this.mode = "style";
                    for (let sty in struc.format) {
                        this.styles.push(txtStyle(struc.format[sty]));
                    }
                }
            }
            if (struc.hasOwnProperty("params")) {
                this.params = struc.params;
            } else {
                this.params = {};
            }
        }
        getLevel() {
            return FunctionLC6.TEXTE;
        }
        toHTML(txt, __) {
            return txt;
        }
        postProcessHTML(__) {}
        createStyleSheet() {
            const styleEl = document.createElement("style");
            document.head.appendChild(styleEl);
            return styleEl.sheet;
        }
        addStyle(styleSheet, selector, rule) {
            let propStr = `.${selector} { `;
            for (let element in rule) {
                let val = rule[element].replace(/^0x00/g, "#");
                propStr += `${element}: ${val}; `;
            }
            propStr += `}\n`;
            styleSheet.insertRule(`${selector}{${propStr}}`, styleSheet.cssRules.length);
        }
    }
    class Defaut extends FunctionLC6 {
        constructor(struc) {
            super(struc);
        }
        getLevel() {
            return FunctionLC6.MOT;
        }
        toHTML(txt, __) {
            return txt;
        }
    }
    class AlternanceLettres extends FunctionLC6 {
        static ilettr=0;
        constructor(struc) {
            super(struc);
            AlternanceLettres.ilettr = 0;
        }
        getLevel() {
            return FunctionLC6.LETTRE;
        }
        toHTML(txt, __) {
            if (txt.trim().length > 0) {
                AlternanceLettres.ilettr += 1;
                AlternanceLettres.ilettr = AlternanceLettres.ilettr % this.styles.length;
                return `<span ${this.mode}="${this.styles[AlternanceLettres.ilettr]}">${txt}</span>`;
            }
            return txt;
        }
    }
    class AlternancePhonemes extends FunctionLC6 {
        static iphon=0;
        constructor(struc) {
            super(struc);
            AlternancePhonemes.iphon = 0;
        }
        getLevel() {
            return FunctionLC6.PHONEME;
        }
        toHTML(txt, __) {
            if (txt.trim().length > 0) {
                AlternancePhonemes.iphon += 1;
                AlternancePhonemes.iphon = AlternancePhonemes.iphon % this.styles.length;
                return `<span ${this.mode}="${this.styles[AlternancePhonemes.iphon]}">${txt}</span>`;
            }
            return txt;
        }
    }
    class Lettres extends FunctionLC6 {
        static filtres={
            a: /[aààâãäå]/gi,
            c: /[cç]/gi,
            e: /[eéèêë]/gi,
            i: /[iìíîï]/gi,
            o: /[oòóõöø]/gi,
            u: /[uùúûü]/gi,
            y: /[yÿ]/gi,
            n: /[nñ]/gi
        };
        constructor(struc) {
            super(struc);
            this.stlettr = {};
            for (let sty in struc.format) {
                let stf = struc.format[sty];
                if (stf.hasOwnProperty("lettres")) {
                    let txtsty = txtStyle(struc.format[sty]);
                    for (let i in stf["lettres"]) {
                        let k = stf["lettres"][i];
                        if (k.length > 0) {
                            if (Lettres.filtres.hasOwnProperty(k)) {
                                this.stlettr[k] = {
                                    reg: Lettres.filtres[k],
                                    sty: txtsty
                                };
                            } else {
                                this.stlettr[k] = {
                                    reg: new RegExp(k, "gi"),
                                    sty: txtsty
                                };
                            }
                        }
                    }
                }
            }
            this.elettr = Object.keys(this.stlettr);
        }
        getLevel() {
            return FunctionLC6.MOT;
        }
        recToHTML(txt, i) {
            if (txt.trim() == 0) return txt;
            let res;
            let k = 0;
            let rtxt = "";
            let regex = this.stlettr[this.elettr[i]].reg;
            let sty = this.stlettr[this.elettr[i]].sty;
            while ((res = regex.exec(txt)) !== null) {
                if (i == 0) {
                    rtxt += txt.slice(k, res.index);
                } else {
                    rtxt += this.recToHTML(txt.slice(k, res.index), i - 1);
                }
                rtxt += `<span ${this.mode}="${sty}">${res[0]}</span>`;
                k = regex.lastIndex;
            }
            if (i == 0) {
                rtxt += txt.slice(k);
            } else {
                rtxt += this.recToHTML(txt.slice(k), i - 1);
            }
            return rtxt;
        }
        toHTML(txt, code, txtElt) {
            const rtxt = this.recToHTML(txt, this.elettr.length - 1);
            return rtxt;
        }
    }
    class Phonemes extends FunctionLC6 {
        constructor(struc) {
            super(struc);
            this.stphon = {};
            this.pictophon = {};
            for (let sty in struc.format) {
                let stf = struc.format[sty];
                if (stf.hasOwnProperty("phonemes")) {
                    let txtsyt = txtStyle(struc.format[sty]);
                    for (let i in stf["phonemes"]) {
                        this.stphon[stf["phonemes"][i]] = txtsyt;
                        if (stf.hasOwnProperty("picto")) {
                            this.pictophon[stf["phonemes"][i]] = stf.picto;
                        }
                    }
                }
            }
        }
        getLevel() {
            return FunctionLC6.PHONEME;
        }
        toHTML(txt, code, textNode) {
            if (this.stphon.hasOwnProperty(code)) {
                let nspan = `<span ${this.mode}="${this.stphon[code]}">${txt}</span>`;
                if (this.pictophon.hasOwnProperty(code)) {
                    let e = document.createElement("span");
                    e.style.position = "absolute";
                    e.style.visibility = "hidden";
                    e.style.width = "auto";
                    e.style.whiteSpace = "nowrap";
                    e.innerHTML = "e";
                    textNode.appendChild(e);
                    let width = e.getBoundingClientRect().width;
                    let cote = Math.min(width, e.getBoundingClientRect().height);
                    width = width * txt.length;
                    e.remove();
                    let img = `<img src="${this.pictophon[code]}" style="width:${cote}px;height:${cote}px;margin:0 auto;display:block; margin-bottom:-${cote / 2}px;"/>`;
                    return `<span style="width: ${width}px; display: inline-block; text-align: center;">${img}${nspan}</span>`;
                } else {
                    return nspan;
                }
            }
            return txt;
        }
    }
    class Syllabes extends FunctionLC6 {
        constructor(struc) {
            super(struc);
            this.sep = "⁞";
            if (struc.hasOwnProperty("separator")) {
                this.sep = struc.separator;
            }
        }
        getLevel() {
            return FunctionLC6.SYLLABE;
        }
        toHTML(txt, pos, __) {
            if (txt.trim().length > 0) {
                if (pos > 0) {
                    return `${this.sep}${txt}`;
                }
                return txt;
            }
            return txt;
        }
    }
    class SyllArc extends FunctionLC6 {
        constructor(struc) {
            super(struc);
        }
        getLevel() {
            return FunctionLC6.SYLLABE;
        }
        toHTML(txt, pos, textNode) {
            let lh = textNode.style.lineHeight;
            if (txt.trim().length > 0) {
                let e = document.createElement("span");
                e.style.position = "absolute";
                e.style.visibility = "hidden";
                e.style.width = "auto";
                e.style.whiteSpace = "nowrap";
                e.innerHTML = txt;
                textNode.appendChild(e);
                let width = e.getBoundingClientRect().width;
                let height = Math.max(10, e.getBoundingClientRect().height / 8);
                e.remove();
                let img = `<img src="img/arc.png" style="width:${width * .98}px;height:${height}px;margin-bottom:${lh * height}px;background-position: center;"/>`;
                return `<span style="width: ${width}px; display: inline-block; text-align: center; vertical-align: top;">${txt}${img}</span>`;
            }
            return txt;
        }
    }
    class AlternanceSyllabes extends FunctionLC6 {
        static isyll=0;
        constructor(struc) {
            super(struc);
            AlternanceSyllabes.isyll = 0;
        }
        getLevel() {
            return FunctionLC6.SYLLABE;
        }
        toHTML(txt, __) {
            if (txt.trim().length > 0) {
                AlternanceSyllabes.isyll += 1;
                AlternanceSyllabes.isyll = AlternanceSyllabes.isyll % this.styles.length;
                return `<span ${this.mode}="${this.styles[AlternanceSyllabes.isyll]}">${txt}</span>`;
            }
            return txt;
        }
    }
    class AlternanceMots extends FunctionLC6 {
        static imot=0;
        constructor(struc) {
            super(struc);
            AlternanceMots.imot = 0;
        }
        getLevel() {
            return FunctionLC6.MOT;
        }
        toHTML(txt, __) {
            if (txt.trim().length > 0) {
                AlternanceMots.imot += 1;
                AlternanceMots.imot = AlternanceMots.imot % this.styles.length;
                return `<span ${this.mode}="${this.styles[AlternanceMots.imot]}">${txt}</span>`;
            }
            return txt;
        }
    }
    class AlternanceLignes extends FunctionLC6 {
        static ilig=0;
        constructor(struc) {
            super(struc);
            AlternanceLignes.ilig = 0;
        }
        getLevel() {
            return FunctionLC6.TEXTE;
        }
        postProcessHTML(elt) {
            let paras = elt.querySelectorAll("p");
            paras.forEach((para => {
                let t_lignes = extractLinesFromTextNode(para);
                let obj = this;
                let rtxt = "";
                t_lignes.forEach((function iterator(ligne) {
                    AlternanceLignes.ilig += 1;
                    AlternanceLignes.ilig = AlternanceLignes.ilig % obj.styles.length;
                    rtxt += `<span ${obj.mode}="${obj.styles[AlternanceLignes.ilig]}">${ligne}</span>`;
                }));
                para.innerHTML = rtxt;
            }));
        }
    }
    class RegleLecture extends FunctionLC6 {
        constructor(struc) {
            super(struc);
        }
        getLevel() {
            return FunctionLC6.TEXTE;
        }
        postProcessHTML(elt) {
            let paras = elt.querySelectorAll("p");
            paras.forEach((para => {
                let t_lignes = extractLinesFromTextNode(para);
                let rtxt = "";
                t_lignes.forEach((function iterator(ligne) {
                    rtxt += `<div class="ligne">${ligne}</div>`;
                }));
                para.innerHTML = rtxt;
            }));
            let obj = this;
            if (obj.styles.length > 0) {
                const lignes = elt.getElementsByClassName("ligne");
                for (let ligne of lignes) {
                    ligne.style = obj.styles[0];
                }
            }
        }
    }
    class Lecteur extends FunctionLC6 {
        constructor(struc) {
            super(struc);
        }
        getLevel() {
            return FunctionLC6.TEXTE;
        }
    }
    function extractLinesFromTextNode(textNode) {
        let e = document.createElement("span");
        e.style.position = "absolute";
        e.style.visibility = "hidden";
        e.style.width = "auto";
        e.style.whiteSpace = "nowrap";
        e.textContent = "";
        textNode.appendChild(e);
        let maxWidth = textNode.getBoundingClientRect().width;
        var lines = [];
        for (let cnode of textNode.childNodes) {
            let oldTextContent = e.innerHTML;
            let addTextContent = cnode.outerHTML;
            if (cnode.nodeType == 3) {
                addTextContent = cnode.textContent;
            }
            e.innerHTML += addTextContent;
            let width = e.getBoundingClientRect().width;
            if (width >= maxWidth) {
                lines.push(oldTextContent);
                e.innerHTML = addTextContent;
            }
        }
        lines.push(e.innerHTML);
        e.remove();
        return lines;
    }
    var lc6classes = {
        defaut: Defaut,
        lettres: Lettres,
        phonemes: Phonemes,
        syllabes: Syllabes,
        syllarc: SyllArc,
        alternphonemes: AlternancePhonemes,
        alternlettres: AlternanceLettres,
        alternsyllabes: AlternanceSyllabes,
        alternmots: AlternanceMots,
        alternlignes: AlternanceLignes,
        reglelecture: RegleLecture,
        lecteur: Lecteur
    };
    class Texte {
        constructor(txt) {
            this.text = txt;
            this.level = FunctionLC6.TEXTE;
            this.portions = new Array;
            this.intercal = new Array;
        }
        prepare(lfunc, lecteur_deb, std_lc, oral_ecrit) {
            let maxlev = 0;
            lfunc.forEach((element => {
                maxlev = Math.max(maxlev, element.getLevel());
            }));
            this.decompose(maxlev, lecteur_deb, std_lc, oral_ecrit);
        }
        decompose(lev, lecteur_deb, std_lc, oral_ecrit) {
            if (lev > this.level) {
                let ntext = this.text;
                let i = 0;
                const pat = /([a-z@àäâéèêëîïôöûùçœ'’0123456789]+)/gi;
                for (const match of ntext.matchAll(pat)) {
                    let nmot = new Mot(match[0]);
                    nmot.decompose(lev, lecteur_deb, std_lc, oral_ecrit);
                    this.portions.push(nmot);
                    this.intercal.push(ntext.slice(i, match.index));
                    i = match.index + match[0].length;
                }
                this.intercal.push(ntext.slice(i));
            }
        }
        span(txt) {
            return txt.length > 0 ? `<span class="mot">${txt}</span>` : "";
        }
        toHTML(lfunc, textElt) {
            let ntext = "";
            if (this.portions.length > 0) {
                for (let i = 0; i < this.portions.length; i++) {
                    let portion = this.portions[i].toHTML(lfunc, textElt);
                    if (this.intercal.length > 0) ntext += this.intercal[i];
                    ntext += portion;
                }
                if (this.intercal.length > 0) ntext += this.intercal[this.portions.length];
            } else {
                ntext = this.text;
            }
            for (let i = 0; i < lfunc.length; i++) {
                let func = lfunc[i];
                if (func.getLevel() == this.level) {
                    ntext = func.toHTML(ntext, textElt);
                }
            }
            return ntext;
        }
    }
    class Mot extends Texte {
        constructor(txt) {
            super(txt);
            this.level = FunctionLC6.MOT;
            this.mot = /([a-zA-ZàäâéèêëîïôöûùçœÂÊÎÔÛÄËÏÖÜÀÇÉÈŒÙ'’]+)/.test(txt);
        }
        decompose(lev, lecteur_deb, std_lc, oral_ecrit) {
            if (lev > this.level && this.mot) {
                if (lev == FunctionLC6.LETTRE) {
                    let ntext = this.text;
                    if (ntext.length < 1) {
                        return;
                    }
                    for (let i = 0; i < ntext.length; i++) {
                        this.portions.push(new Lettre(ntext[i]));
                    }
                } else {
                    try {
                        var phon = LireCouleur.extrairePhonemes(this.text, lecteur_deb);
                        if (phon === null) {
                            this.mot = false;
                        } else {
                            var sylls = LireCouleur.extraireSyllabes(phon, std_lc, oral_ecrit);
                            var nbsylls = sylls.length;
                            var isyll = 0;
                            sylls.forEach((element => {
                                var nsyll = new Syllabe("", isyll, nbsylls);
                                nsyll.compose(element, lev);
                                this.portions.push(nsyll);
                                isyll += 1;
                            }));
                        }
                    } catch (error) {
                        console.error(error);
                        this.mot = false;
                    }
                }
            }
        }
        toHTML(lfunc, txtElt) {
            if (!this.mot) {
                return this.span(this.text);
            }
            return this.span(super.toHTML(lfunc, txtElt));
        }
    }
    class Syllabe extends Texte {
        constructor(txt, index, nbobj) {
            super(txt);
            this.index = index;
            this.level = FunctionLC6.SYLLABE;
        }
        compose(lcs, lev) {
            if (lev > this.level) {
                lcs.phonemes.forEach((element => {
                    let nphon = new Phoneme(element.lettres, element.phoneme);
                    this.portions.push(nphon);
                    this.text += element.lettres;
                }));
            } else {
                lcs.phonemes.forEach((element => {
                    this.text += element.lettres;
                }));
            }
        }
        toHTML(lfunc, txtElt) {
            let ntext = "";
            if (this.portions.length > 0) {
                this.portions.forEach((element => {
                    ntext += element.toHTML(lfunc, txtElt);
                }));
            } else {
                ntext = this.text;
            }
            for (let i = 0; i < lfunc.length; i++) {
                let func = lfunc[i];
                if (func.getLevel() == this.level) {
                    ntext = func.toHTML(ntext, this.index, txtElt);
                }
            }
            return ntext;
        }
    }
    class Phoneme extends Texte {
        constructor(txt, code) {
            super(txt);
            this.code = code;
            this.level = FunctionLC6.PHONEME;
        }
        toHTML(lfunc, txtElt) {
            let ntext = "";
            for (let i = 0; i < lfunc.length; i++) {
                let func = lfunc[i];
                if (func.getLevel() == this.level) {
                    ntext = func.toHTML(this.text, this.code, txtElt);
                }
            }
            return ntext;
        }
    }
    class Lettre extends Texte {
        constructor(txt, code) {
            super(txt);
            this.code = code;
            this.level = FunctionLC6.LETTRE;
        }
        toHTML(lfunc, txtElt) {
            let ntext = "";
            for (let i = 0; i < lfunc.length; i++) {
                let func = lfunc[i];
                if (func.getLevel() == this.level) {
                    ntext = func.toHTML(this.text, this.code, txtElt);
                }
            }
            return ntext;
        }
    }
    const profilDefaut1 = '{"name":"Syllabes colorées","description":"Alternance de couleurs sur les syllabes et marquage des phonèmes muets","params":{"SYLLABES_ECRITES":true,"novice_reader":true,"SYLLABES_LC":true},"format":{"font_name":"   ","color":"#111111","background":"#ffffff","line_spacing":150,"scale_width":150,"height":20,"page_width":50},"process":[{"function":"alternsyllabes","format":[{"color":"#ea0000","background":"#ffffff"},{"color":"#0000e1","background":"#ffffff"}]},{"function":"phonemes","format":[{"selection":["#","verb_3p","#_amb"],"color":"#aaaaaa","background":"#ffffff","phonemes":["#","verb_3p","#_amb"]}]}]}';
    const profilDefaut2 = '{"name":"Lecture texte","description":"Lit le texte affiché","params":{"SYLLABES_ECRITES":true,"novice_reader":false,"SYLLABES_LC":true},"format":{"font_name":"Accessible DfA","color":"#000000","background":"#ffffff","line_spacing":130,"scale_width":100,"height":20,"page_width":70},"process":[{"function":"lecteur","params":{"rate":8}},{"function":"defaut"}]}';
    const profilDefaut3 = '{"name":"Mots colorés","description":"Alternance de couleurs sur les mots et marquage des phonèmes muets","params":{"SYLLABES_ECRITES":true,"novice_reader":true,"SYLLABES_LC":true},"format":{"font_name":"   ","color":"#111111","background":"#ffffff","line_spacing":150,"scale_width":150,"height":20},"process":[{"function":"alternmots","format":[{"color":"#000000","background":"#ffff80"},{"color":"#000000","background":"#80ff80"}]},{"function":"phonemes","format":[{"selection":["#","verb_3p","#_amb"],"color":"#aaaaaa","background":"#ffffff","phonemes":["#","verb_3p","#_amb"]}]}]}';
    const profilDefaut4 = '{"name":"Graphèmes colorés","params":{"novice_reader":true},"format":{"height":24,"line_spacing":130,"page_width":70},"process":[{"function":"phonemes","format":[{"color":"#999999","phonemes":["#","verb_3p","#_amb"]},{"color":"#3333ff","phonemes":["a"]},{"color":"#ff0000","phonemes":["q","q_caduc","x"]},{"color":"#33cc00","phonemes":["i"]},{"color":"#cc6600","phonemes":["o","o_comp","o_ouvert"]},{"color":"#ffcc33","phonemes":["u"]},{"color":"#006600","phonemes":["y"]},{"color":"#33ffff","phonemes":["e","e_comp"]},{"color":"#339999","phonemes":["e^","e^_comp"]},{"color":"#3333ff","stroke":true,"bold":true,"phonemes":["a~"]},{"color":"#006600","bold":true,"phonemes":["e~","x~"]},{"color":"#990000","bold":true,"phonemes":["x^"]},{"color":"#cc6600","stroke":true,"bold":true,"phonemes":["o~"]}]}]}';
    const profilDefaut5 = '{"name":"Syllabes séparées","description":"Sépare les syllabes","params":{"SYLLABES_ECRITES":true,"novice_reader":false,"SYLLABES_LC":true},"format":{"font":"   ","color":"#111111","background":"#ffffff","line_spacing":200,"scale_width":150,"height":20},"process":[{"separator":"˰","function":"syllabes"},{"function":"phonemes","format":[{"selection":["#_amb","#","verb_3p"],"color":"#9b9b9b","background":"#ffffff","phonemes":["#_amb","#","verb_3p"]}]},{"function":"alternmots","format":[{"color":"#000000","background":"#f8fec7"},{"color":"#000000","background":"#dfefff"}]}]}';
    var profilsParDefaut = `[${profilDefaut1},${profilDefaut2},${profilDefaut3},${profilDefaut4},${profilDefaut5}]`;
    class UserProfile {
        constructor(jsonProfil) {
            this.json = JSON.parse(JSON.stringify(jsonProfil));
            this.functions = new Array;
            this.style = "";
            this.std_lc = "lc";
            this.oral_ecrit = "ecrit";
            this.lecteur_deb = false;
            this.id = jsonProfil.name;
            if (jsonProfil.hasOwnProperty("format")) {
                this.style = txtStyle(jsonProfil["format"]);
            } else {
                this.json.format = new Object;
            }
            if (jsonProfil.hasOwnProperty("process")) {
                for (let i = 0; i < jsonProfil.process.length; i++) {
                    let fct = jsonProfil.process[i];
                    if (fct.hasOwnProperty("function") && lc6classes.hasOwnProperty(fct.function)) {
                        this.functions.push(new lc6classes[fct.function](fct));
                    }
                }
            } else {
                this.json.process = new Object;
            }
            if (jsonProfil.hasOwnProperty("params")) {
                if (jsonProfil.params.hasOwnProperty("novice_reader")) {
                    this.lecteur_deb = jsonProfil.params.novice_reader;
                }
                if (jsonProfil.params.hasOwnProperty("SYLLABES_LC")) {
                    if (!jsonProfil.params.SYLLABES_LC) {
                        this.std_lc = "std";
                    }
                }
                if (jsonProfil.params.hasOwnProperty("SYLLABES_STD")) {
                    if (jsonProfil.params.SYLLABES_STD) {
                        this.std_lc = "std";
                    }
                }
                if (jsonProfil.params.hasOwnProperty("SYLLABES_ORALES")) {
                    if (jsonProfil.params.SYLLABES_ORALES) {
                        this.oral_ecrit = "oral";
                    }
                }
                if (jsonProfil.params.hasOwnProperty("SYLLABES_ECRITES")) {
                    if (!jsonProfil.params.SYLLABES_ECRITES) {
                        this.oral_ecrit = "oral";
                    }
                }
            } else {
                this.json.params = new Object;
            }
        }
        toJSONString() {
            return JSON.stringify(this.json);
        }
        toHTML(text, textElt) {
            this.txt = new Texte(text);
            this.txt.prepare(this.functions, this.lecteur_deb, this.std_lc, this.oral_ecrit);
            return this.txt.toHTML(this.functions, textElt);
        }
        postProcessHTML(textElt) {
            for (let i = 0; i < this.functions.length; i++) {
                let func = this.functions[i];
                if (func.getLevel() == FunctionLC6.TEXTE) {
                    func.postProcessHTML(textElt);
                }
            }
        }
        hasFunction(functionName) {
            let func = lc6classes[functionName];
            for (let i = 0; i < this.functions.length; i++) {
                if (this.functions[i] instanceof func) {
                    return true;
                }
            }
            return false;
        }
        getFunction(functionName) {
            let func = lc6classes[functionName];
            for (let i = 0; i < this.functions.length; i++) {
                if (this.functions[i] instanceof func) {
                    return this.functions[i];
                }
            }
            return undefined;
        }
    }
    class UserProfiles {
        constructor() {
            let lccookie = this.getCookie("lirecouleur6");
            let icookie = this.getCookie("lirecouleur-index-profil");
            let cook = null;
            if (lccookie !== null) {
                try {
                    cook = JSON.parse(lccookie);
                } catch (error) {
                    console.log(error);
                    cook = null;
                }
            }
            if (cook === null) {
                cook = JSON.parse(profilsParDefaut);
            }
            if (icookie !== null) {
                this.indexCookie = parseInt(icookie);
            } else {
                this.indexCookie = 0;
            }
            this.profiles = new Array;
            for (let i = 0; i < cook.length; i++) {
                let elem = cook[i];
                this.profiles.push(new UserProfile(cook[i]));
            }
        }
        toJSONString() {
            let txt = "[";
            let sep = "";
            for (let i = 0; i < this.profiles.length; i++) {
                txt += sep + this.profiles[i].toJSONString();
                sep = ",";
            }
            txt += "]";
            return txt;
        }
        replaceProfile(index, json) {
            if (this.profiles.length > 1) {
                if (index > -1 && index < this.profiles.length) {
                    delete this.profiles[index];
                    this.profiles[index] = new UserProfile(json);
                    this.setCookie("lirecouleur6", this.toJSONString(), 365);
                }
            }
        }
        addProfile(json) {
            var nbProfils = this.profiles.length;
            let cpt = 0;
            json.name = json.name.trim();
            for (let i = 0; i < nbProfils; i++) {
                if (this.profiles[i].id == json.name) {
                    cpt++;
                }
            }
            if (cpt > 0) {
                json.name += " (1)";
            }
            this.profiles.push(new UserProfile(json));
            this.setCookie("lirecouleur6", this.toJSONString(), 365);
            this.selectProfile(nbProfils);
        }
        removeProfile(index) {
            if (this.profiles.length > 1) {
                if (index > -1 && index < this.profiles.length) {
                    if (this.indexCookie >= index) {
                        this.selectProfile(this.indexCookie - 1);
                    }
                    this.profiles.splice(index, 1);
                    this.setCookie("lirecouleur6", this.toJSONString(), 365);
                }
            }
        }
        getNbProfiles() {
            return this.profiles.length;
        }
        getProfileIndex(i) {
            return this.profiles[i];
        }
        getSelectedProfile() {
            if (this.indexCookie < 0 || this.indexCookie > this.profiles.length - 1) {
                this.indexCookie = this.profiles.length - 1;
            }
            return this.profiles[this.indexCookie];
        }
        getSelectedProfileIndex() {
            return this.indexCookie;
        }
        selectProfile(i) {
            this.indexCookie = i;
            this.setCookie("lirecouleur-index-profil", i.toString(), 365);
        }
        setCookie(cname, cvalue, exdays) {
            const d = new Date;
            d.setTime(d.getTime() + exdays * 24 * 60 * 60 * 1e3);
            let expires = "expires=" + d.toUTCString();
            document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/;SameSite=Strict";
        }
        getCookie(cname) {
            let name = cname + "=";
            let ca = document.cookie.split(";");
            for (let i = 0; i < ca.length; i++) {
                let c = ca[i];
                while (c.charAt(0) == " ") {
                    c = c.substring(1);
                }
                if (c.indexOf(name) == 0) {
                    let substr = c.substring(name.length, c.length);
                    return decodeURIComponent(substr);
                }
            }
            return null;
        }
    }
    const defaultProfileJson = `\n{\n    "name"   : "Graphèmes colorés",\n    "params" : {"novice_reader":true},\n    "format" : {"line_spacing":150,"page_width":70},\n    "process":[\n        {\n            "function":"phonemes",\n            "format":[\n                {"color":"#999999",                               "phonemes":["#","verb_3p","#_amb"],   "phonetics":"",        "example":["lettre muette"]},\n                {"color":"#7f3c00",                               "phonemes":["a"],                     "phonetics":"a",       "example":["patte", "pâte"]},\n                {"color":"#6688ff",                               "phonemes":["q","q_caduc","x", "x^"], "phonetics":"ø, ə, œ", "example":["je, une, oeil"]},\n                {"color":"#ffd200", "stroke":false, "bold":false, "phonemes":["i"],                     "phonetics":"i",       "example":["si"]},\n                {"color":"#fee347",                               "phonemes":["j"],                     "phonetics":"j",       "example":["fille"]},\n                {"color":"#ff47c2",                               "phonemes":["o","o_comp","o_ouvert"], "phonetics":"o",       "example":["rose", "taureau"]},\n                {"color":"#ff0000",                               "phonemes":["u"],                     "phonetics":"u",       "example":["doux"]},\n                {"color":"#c40083",                               "phonemes":["y"],                     "phonetics":"y",       "example":["tu"]},\n                {"color":"#ff7900",                               "phonemes":["e","e_comp"],            "phonetics":"e",       "example":["blé", "et"]},\n                {"color":"#008000",                               "phonemes":["e^","e^_comp"],          "phonetics":"ɛ",       "example":["è, ai"]},\n                {"color":"#16b84e", "stroke":false, "bold":false, "phonemes":["a~"],                    "phonetics":"ã", "example":["enfant"]},\n                {"color":"#cfc3b4",                 "bold":false, "phonemes":["e~","x~"],               "phonetics":"ɛ̃, œ̃",    "example":["vin", "main", "un"]},\n                {"color":"#f88e55", "stroke":false, "bold":false, "phonemes":["o~"],                    "phonetics":"ɔ̃",       "example":["bon"]},\n                {"color":"#00ffcc",                               "phonemes":["k", "k_qu"],             "phonetics":"k",       "example":["coq", "quai"]},\n                {"color":"#bef574",                               "phonemes":["s^"],                    "phonetics":"ʃ",       "example":["ch", "sh"]},\n                {"color":"#bf3030",                               "phonemes":["f", "f_ph"],             "phonetics":"f",       "example":["feu", "phi"]},\n                {"color":"#66ff33",                               "phonemes":["g", "g_u"],              "phonetics":"g",       "example":["gars", "gui"]},\n                {"color":"#ffff66", "stroke":false,               "phonemes":["z^", "z^_g"],            "phonetics":"ʒ",       "example":["j'ai, geai"]},\n                {"color":"#b58e6b",                               "phonemes":["wa"],                    "phonetics":"wa",      "example":["oie"]},\n                {"color":"#095228",                               "phonemes":["s", "s_c", "s_t"],       "phonetics":"s",       "example":["ss", "ç"]},\n                {"color":"#6c0277",                               "phonemes":["z", "z_s"],              "phonetics":"z",       "example":["zone"]},\n                {"color":"#7f3c00",                               "phonemes":["p"],                     "phonetics":"p",       "example":["pont"]},\n                {"color":"#6688ff",                               "phonemes":["b"],                     "phonetics":"b",       "example":["bon"]},\n                {"color":"#ffd200",                               "phonemes":["t"],                     "phonetics":"t",       "example":["temps"]},\n                {"color":"#fee347",                               "phonemes":["d"],                     "phonetics":"d",       "example":["dans"]},\n                {"color":"#ff47c2",                               "phonemes":["v"],                     "phonetics":"v",       "example":["vent"]},\n                {"color":"#ff0000",                               "phonemes":["m"],                     "phonetics":"m",       "example":["mont"]},\n                {"color":"#c40083",                               "phonemes":["n"],                     "phonetics":"n",       "example":["nom"]},\n                {"color":"#ff7900",                               "phonemes":["n~"],                    "phonetics":"ɲ",       "example":["agneau"]},\n                {"color":"#008000",                               "phonemes":["g~"],                    "phonetics":"ŋ",       "example":["camping"]},\n                {"color":"#16b84e",                               "phonemes":["l"],                     "phonetics":"l",       "example":["long"]},\n                {"color":"#cfc3b4",                               "phonemes":["r"],                     "phonetics":"ʁ",       "example":["rond"]}\n\n            ]\n        }\n    ]\n}\n`;
    getDefaultProfile = () => {
        const cg = JSON.parse(defaultProfileJson);
        return JsonProfile.from(cg);
    };
    class JsonProfile {
        constructor(name, description, params, format, process) {
            this.name = name;
            this.description = description;
            this.params = params;
            this.format = format;
            this.process = process;
        }
        stringify=() => JSON.stringify(this);
        asUserProfile=() => new UserProfile(JSON.parse(this.stringify()));
        getProcess=() => new ProfileProcess(this.process);
        addFunc(funcObj) {
            this.process.push(funcObj);
            return this;
        }
        unshiftFunc(funcObj) {
            this.process.unshift(funcObj);
            return this;
        }
        getFuncAt=index => this.process[index];
        setFuncAt(index, funcObj) {
            this.process[index] = funcObj;
        }
        funcIndex=funcName => this.process.findIndex((f => f.function === funcName));
        replaceOrAddFunc(funcObj) {
            const index = this.funcIndex(funcObj.function);
            if (index == -1) this.addFunc(funcObj); else this.setFuncAt(index, funcObj);
            return this;
        }
        getSyllabesFunc=() => this.process[this.funcIndex("syllabes")];
        setSyllabesSeparator=sep => this.getSyllabesFunc().separator = sep;
        getPhonemesFunc=() => this.process[this.funcIndex("phonemes")];
        getSpecTable=() => this.getPhonemesFunc().format;
        getColors=() => this.getSpecTable().map((obj => obj.color));
        getFontSpecs=() => this.getSpecTable().map((obj => ({
            color: obj.color,
            bold: obj.bold,
            stroke: obj.stroke
        })));
        setFontSpecAt=(index, color, bold, stroke) => {
            this.getSpecTable().splice(index, 0, {
                color: color,
                stroke: stroke,
                bold: bold
            });
        };
        addSpec=spec => {
            this.getSpecTable().push(spec);
        };
        removeSpec=spec => {
            const phoneme = spec.phonemes[0];
            const specTable = this.getSpecTable();
            const specIndex = specTable.findIndex((p => p.phonemes.includes(phoneme)));
            specTable.splice(specIndex, 1);
        };
        static from(obj) {
            let jp = new JsonProfile(obj.name, obj.description, obj.params, obj.format, obj.process);
            jp.name = obj.name;
            jp.description = obj.description;
            jp.params = obj.params;
            jp.format = obj.format;
            jp.process = obj.process;
            return jp;
        }
    }
    const adapt = (usedProfile, id) => {
        let elt = document.getElementById(id);
        if (!elt) {
            console.log(`adapt() called on 'falsy' element ${elt}`);
            return;
        }
        if (!elt.originalContent) elt.originalContent = elt.textContent;
        let html = usedProfile.toHTML(elt.originalContent, elt);
        elt.innerHTML = html;
        elt.style = usedProfile.style;
        usedProfile.postProcessHTML(elt);
    };
    const cancelAdapt = id => {
        const elt = document.getElementById(id);
        if (elt.originalContent) elt.textContent = elt.originalContent;
    };
    return JsonProfile;
})();

"use strict";

let categoriesServiceIsInstantiated;

class CategoriesService {
    selectedMode;
    settingAccordions=[ {
        name: "app-text",
        open: false
    }, {
        name: "app-layout",
        open: false
    }, {
        name: "app-sound",
        open: false
    }, {
        name: "app-navigation",
        open: false
    } ];
    constructor() {
        if (categoriesServiceIsInstantiated) {
            throw new Error("CategoriesService is already instantiated.");
        }
        categoriesServiceIsInstantiated = true;
    }
    openCategory=category => {
        let currentCategory = "allClosed";
        const mainIndex = this.settingAccordions.findIndex((o => o.name === category.toLowerCase()));
        this.settingAccordions.forEach(((accordion, index) => {
            accordion.open = index === mainIndex ? !accordion.open : false;
            if (accordion.open) {
                currentCategory = accordion.name;
            }
        }));
        localStorageServiceInstance.setItem("current-category", currentCategory);
    };
    openMainCategory=selectedMode => {
        let mainAccordion;
        return localStorageServiceInstance.getItem("current-category").then((result => {
            if (result) {
                mainAccordion = result;
            } else {
                if (this.selectedMode !== selectedMode) {
                    this.selectedMode = selectedMode;
                    switch (selectedMode) {
                      case "visionPlus":
                        mainAccordion = "app-layout";
                        break;

                      case "facilePlus":
                      default:
                        mainAccordion = "app-text";
                        break;
                    }
                }
            }
            this.settingAccordions.forEach(((accordion, index) => {
                accordion.open = accordion.name === mainAccordion;
            }));
            return this.settingAccordions;
        }));
    };
}

"use strict";

let domServiceIsInstantiated;

class DomService {
    excludedElements=`${APP_NAME}, script`;
    constructor() {
        if (domServiceIsInstantiated) {
            throw new Error("DomService is already instantiated.");
        }
        domServiceIsInstantiated = true;
    }
    getFocusableElements=() => {
        const not = {
            inert: "[inert],[inert] *",
            negTabIndex: '[tabindex^="-"]',
            disabled: ":disabled"
        };
        const focusableElt = [ `a[href]:not(${not.inert},${not.negTabIndex}`, `area[href]:not(${not.inert},${not.negTabIndex}`, `input:not([type="hidden"],[type="radio"],${not.inert},${not.negTabIndex},${not.disabled}`, `input[type="radio"]:not(${not.inert},${not.negTabIndex},${not.disabled}`, `select:not(${not.inert},${not.negTabIndex},${not.disabled}`, `textarea:not(${not.inert},${not.negTabIndex},${not.disabled}`, `button:not(${not.inert},${not.negTabIndex},${not.disabled}`, `details:not(${not.inert} > summary:first-of-type,${not.negTabIndex}`, `iframe:not(${not.inert},${not.negTabIndex}`, `audio[controls]:not(${not.inert},${not.negTabIndex}`, `video[controls]:not(${not.inert},${not.negTabIndex}`, `[contenteditable]:not(${not.inert},${not.negTabIndex}`, `[tabindex]:not(${not.inert},${not.negTabIndex}` ];
        return Array.from(document.querySelectorAll(focusableElt.join(","))).filter((el => !el.disabled && el.tabIndex >= 0));
    };
    addButtonsInDom=(button, start = false) => {
        let container;
        let fragment = document.createDocumentFragment();
        let rightPosition = document.querySelector(APP_NAME)?.shadowRoot?.querySelector("app-toolbar")?.classList.contains("close") ? BTN_RIGHT_POS_DEFAULT : BTN_RIGHT_POS_OPEN;
        if (document.querySelector(`#${CONTAINER_BUTTONS_ID}`)) {
            container = document.querySelector(`#${CONTAINER_BUTTONS_ID}`);
        } else {
            container = document.createElement("div");
            container.setAttribute("id", CONTAINER_BUTTONS_ID);
            let styleContainerButtons = `\n\t\t\t\t#${CONTAINER_BUTTONS_ID} {\n\t\t\t\t\tfont-size: 16px;\n\t\t\t\t\tdisplay: flex;\n\t\t\t\t\tflex-direction: column;\n\t\t\t\t\tgap: 1em;\n\t\t\t\t\tposition: fixed;\n\t\t\t\t\tbottom: 1em;\n\t\t\t\t\tright: ${rightPosition};\n\t\t\t\t\tz-index: calc(infinity);\n\t\t\t\t}\n\n\t\t\t\t#${CONTAINER_BUTTONS_ID} .button-row {\n\t\t\t\t\tdisplay: flex;\n\t\t\t\t\tgap: 1em;\n\t\t\t\t\tjustify-content: flex-end;\n\t\t\t\t}\n\n\t\t\t\t#${CONTAINER_BUTTONS_ID} button {\n\t\t\t\t\tbackground: #f16e00;\n\t\t\t\t\tcolor: #000;\n\t\t\t\t\tborder: 2px solid currentColor;\n\t\t\t\t\tfont-weight: bold;\n\t\t\t\t\tpadding: 1em 2em;\n\t\t\t\t\toutline: 2px solid #fff;\n\t\t\t\t\tbox-shadow: 0 0 6px 3px #bbb;\n\t\t\t\t}\n\n\t\t\t\t#${CONTAINER_BUTTONS_ID} button:hover {\n\t\t\t\t\tbackground: #000;\n\t\t\t\t\tcolor: #fff;\n\t\t\t\t}\n\n\t\t\t\t#${CONTAINER_BUTTONS_ID} button:active {\n\t\t\t\t\tbackground: #fff;\n\t\t\t\t\tcolor: #000;\n\t\t\t\t}\n\n\t\t\t\t#${CONTAINER_BUTTONS_ID} button:focus {\n\t\t\t\t\toutline: 3px solid #000;\n    \t\t\toutline-offset: 2px;\n\t\t\t\t}\n\t\t\t`;
            stylesServiceInstance.setStyle("container-buttons", styleContainerButtons);
        }
        const isScrollButton = this.isScrollButton(button);
        const rowClass = isScrollButton ? "scroll-row" : "navigation-row";
        let targetRow = container.querySelector(`.${rowClass}`);
        if (!targetRow) {
            targetRow = document.createElement("div");
            targetRow.className = `button-row ${rowClass}`;
            if (isScrollButton) {
                container.appendChild(targetRow);
            } else {
                const scrollRow = container.querySelector(".scroll-row");
                if (scrollRow) {
                    container.insertBefore(targetRow, scrollRow);
                } else {
                    container.appendChild(targetRow);
                }
            }
        }
        let btn = document.createElement("button");
        btn.setAttribute("id", `${CONTAINER_BUTTONS_ID}__${button}`);
        btn.type = "button";
        btn.tabIndex = -1;
        btn.innerText = i18nServiceInstance.getMessage(button);
        btn.title = i18nServiceInstance.getMessage(`${button}_instruction`);
        if (start) {
            targetRow.prepend(btn);
        } else {
            targetRow.appendChild(btn);
        }
        fragment.appendChild(container);
        document.body.appendChild(fragment);
    };
    isScrollButton=button => button.includes("scroll_");
    removeButtonsInDom=button => {
        const buttonElement = document.querySelector(`#${CONTAINER_BUTTONS_ID}__${button}`);
        const parentRow = buttonElement?.parentElement;
        buttonElement?.remove();
        if (parentRow && parentRow.children.length === 0) {
            parentRow.remove();
        }
        if (document.querySelector(`#${CONTAINER_BUTTONS_ID}`)?.children.length === 0) {
            document.querySelector(`#${CONTAINER_BUTTONS_ID}`)?.remove();
            stylesServiceInstance.removeStyle("container-buttons");
        }
    };
}

"use strict";

let dragDropServiceIsInstantiated;

class DragDropService {
    button=null;
    isDragging=false;
    isEnabled=false;
    justDragged=false;
    offsetX=0;
    offsetY=0;
    initialPointerX=0;
    initialPointerY=0;
    handlerPointerDown;
    handlerPointerMove;
    handlerPointerUp;
    handlerClick;
    handlerResize;
    constructor() {
        if (dragDropServiceIsInstantiated) {
            throw new Error("DragDropService is already instantiated.");
        }
        dragDropServiceIsInstantiated = true;
        this.handlerPointerDown = this.onPointerDown.bind(this);
        this.handlerPointerMove = this.onPointerMove.bind(this);
        this.handlerPointerUp = this.onPointerUp.bind(this);
        this.handlerClick = this.onClickCapture.bind(this);
        this.handlerResize = this.onResize.bind(this);
    }
    init=button => {
        this.button = button;
        this.restorePosition();
    };
    enable=() => {
        if (!this.button || this.isEnabled) {
            return;
        }
        this.isEnabled = true;
        this.button.addEventListener("pointerdown", this.handlerPointerDown);
        this.button.addEventListener("click", this.handlerClick, true);
        window.addEventListener("resize", this.handlerResize);
        this.clampPosition();
    };
    disable=() => {
        if (!this.button || !this.isEnabled) {
            return;
        }
        this.isEnabled = false;
        this.button.removeEventListener("pointerdown", this.handlerPointerDown);
        this.button.removeEventListener("click", this.handlerClick, true);
        document.removeEventListener("pointermove", this.handlerPointerMove);
        document.removeEventListener("pointerup", this.handlerPointerUp);
        window.removeEventListener("resize", this.handlerResize);
        this.isDragging = false;
        this.justDragged = false;
        if (this.button) {
            this.button.style.cursor = "grab";
        }
    };
    onPointerDown=event => {
        if (!this.button || !this.isEnabled) {
            return;
        }
        this.isDragging = false;
        this.justDragged = false;
        this.initialPointerX = event.clientX;
        this.initialPointerY = event.clientY;
        const rect = this.button.getBoundingClientRect();
        this.offsetX = event.clientX - rect.left;
        this.offsetY = event.clientY - rect.top;
        document.addEventListener("pointermove", this.handlerPointerMove);
        document.addEventListener("pointerup", this.handlerPointerUp);
        this.button.style.cursor = "grabbing";
        event.preventDefault();
    };
    onPointerMove=event => {
        if (!this.button) {
            return;
        }
        const deltaX = Math.abs(event.clientX - this.initialPointerX);
        const deltaY = Math.abs(event.clientY - this.initialPointerY);
        if (deltaX > BTN_CPLUS_DRAG_TRESHOLD || deltaY > BTN_CPLUS_DRAG_TRESHOLD) {
            this.isDragging = true;
        }
        let newX = event.clientX - this.offsetX;
        let newY = event.clientY - this.offsetY;
        const maxX = this.getMaxX();
        const maxY = this.getMaxY();
        newX = this.clamp(newX, maxX);
        newY = this.clamp(newY, maxY);
        this.button.style.left = `${newX}px`;
        this.button.style.top = `${newY}px`;
        this.button.style.right = "auto";
        event.preventDefault();
    };
    onPointerUp=event => {
        if (!this.button) {
            return;
        }
        document.removeEventListener("pointermove", this.handlerPointerMove);
        document.removeEventListener("pointerup", this.handlerPointerUp);
        this.button.style.cursor = "grab";
        if (this.isDragging) {
            this.justDragged = true;
            this.savePosition();
            event.preventDefault();
            event.stopPropagation();
            setTimeout((() => {
                this.justDragged = false;
            }), 100);
        }
        this.isDragging = false;
    };
    onClickCapture=event => {
        if (this.justDragged) {
            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();
        }
    };
    onResize=() => {
        this.clampPosition();
    };
    clampPosition=() => {
        if (!this.button) {
            return;
        }
        const rect = this.button.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) {
            return;
        }
        const maxX = this.getMaxX();
        const maxY = this.getMaxY();
        let currentLeft = parseFloat(this.button.style.left) || rect.left;
        let currentTop = parseFloat(this.button.style.top) || rect.top;
        if (this.button.style.left === "" || this.button.style.top === "") {
            currentLeft = rect.left;
            currentTop = rect.top;
        }
        const newX = this.clamp(currentLeft, maxX);
        const newY = this.clamp(currentTop, maxY);
        this.button.style.left = `${newX}px`;
        this.button.style.top = `${newY}px`;
        this.button.style.right = "auto";
        this.savePosition();
    };
    savePosition=() => {
        if (!this.button) {
            return;
        }
        const rect = this.button.getBoundingClientRect();
        localStorageServiceInstance.setItem("button-position-x", rect.left.toString());
        localStorageServiceInstance.setItem("button-position-y", rect.top.toString());
    };
    restorePosition=() => {
        if (!this.button) {
            return;
        }
        Promise.all([ localStorageServiceInstance.getItem("button-position-x"), localStorageServiceInstance.getItem("button-position-y") ]).then((([savedX, savedY]) => {
            if (savedX && savedY) {
                let x = parseFloat(savedX);
                let y = parseFloat(savedY);
                const maxX = this.getMaxX();
                const maxY = this.getMaxY();
                x = this.clamp(x, maxX);
                y = this.clamp(y, maxY);
                this.button.style.left = `${x}px`;
                this.button.style.top = `${y}px`;
                this.button.style.right = "auto";
            } else {
                this.button.style.left = "auto";
                this.button.style.top = BTN_CPLUS_POS_DEFAULT;
                this.button.style.right = BTN_CPLUS_POS_DEFAULT;
            }
        }));
    };
    getMaxX=() => window.innerWidth - this.button.offsetWidth - BTN_CPLUS_SCROLLBAR_MARGIN;
    getMaxY=() => window.innerHeight - this.button.offsetHeight;
    clamp(value, max, min = 0) {
        return Math.max(min, Math.min(value, max));
    }
}

"use strict";

let modeOfUseServiceIsInstantiated;

let pendingNewCustomValueSetting = null;

class ModeOfUseService {
    constructor() {
        if (modeOfUseServiceIsInstantiated) {
            throw new Error("ModeOfUseService is already instantiated.");
        }
        modeOfUseServiceIsInstantiated = true;
    }
    get pendingFeedbackSetting() {
        return pendingNewCustomValueSetting;
    }
    clearPendingFeedbackSetting() {
        pendingNewCustomValueSetting = null;
    }
    setSelectedMode=newSelectedModeName => {
        localStorageServiceInstance.getItem(JSON_NAME).then((result => {
            let json = result;
            if (json.selectedMode !== undefined && json.selectedMode === newSelectedModeName) {
                filesServiceInstance.getJSONFile("modes-of-use").then((result => {
                    const defaultJson = result;
                    let resetMode;
                    defaultJson.modes.forEach((mode => {
                        if (Object.keys(mode)[0] === json.selectedMode) {
                            resetMode = mode;
                        }
                    }));
                    json.modes.forEach(((mode, index) => {
                        if (Object.keys(mode)[0] === json.selectedMode) {
                            json.modes[index] = resetMode;
                        }
                    }));
                    json.selectedMode = newSelectedModeName;
                    colorReadServiceInstance.resetColorOverrides().then((() => {
                        localStorageServiceInstance.setItem(JSON_NAME, json);
                        localStorageServiceInstance.setItem("selectedModeName", newSelectedModeName);
                    }));
                }));
            } else {
                json.selectedMode = newSelectedModeName;
                localStorageServiceInstance.setItem(JSON_NAME, json);
                localStorageServiceInstance.setItem("selectedModeName", newSelectedModeName);
            }
        }));
    };
    getSelectedMode(json) {
        let selectedMode;
        json.modes.forEach((mode => {
            if (Object.entries(mode)[0][0] === json.selectedMode) {
                selectedMode = mode;
            }
        }));
        return JSON.stringify(selectedMode);
    }
    setSettingValue=(settingName, newIndex, removeCustom = false) => {
        let jsonIsEdited = false;
        return localStorageServiceInstance.getItem(JSON_NAME).then((result => {
            let json = result;
            json.modes.forEach((mode => {
                if (Object.keys(mode)[0] === json.selectedMode) {
                    let modeSettings = Object.entries(mode)[0][1];
                    let setting = modeSettings.find((o => stringServiceInstance.normalizeSettingName(Object.keys(o)[0]) === stringServiceInstance.normalizeSettingName(settingName)));
                    let settingValues = Object.entries(setting)[0][1];
                    let values = settingValues.values.split(",");
                    let indexSetting = modeSettings.indexOf(setting);
                    modeSettings.splice(indexSetting, 1);
                    if (removeCustom && values[3]) {
                        values.pop();
                        settingValues.values = values.toString();
                    }
                    settingValues.valueSelected = newIndex;
                    modeSettings.push(setting);
                    const colorReadIndex = modeSettings.findIndex((o => Object.keys(o)[0] === "colorRead"));
                    if (colorReadIndex !== -1) {
                        modeSettings.push(...modeSettings.splice(colorReadIndex, 1));
                    }
                    localStorageServiceInstance.setItem(JSON_NAME, json);
                    jsonIsEdited = true;
                }
            }));
            return jsonIsEdited;
        })).catch((error => {
            console.error("Your setting could not be saved.");
            return jsonIsEdited;
        }));
    };
    getSetting(settingName) {
        let setting;
        return localStorageServiceInstance.getItem(JSON_NAME).then((result => {
            let json = result;
            json.modes.forEach((mode => {
                if (Object.keys(mode)[0] === json.selectedMode) {
                    let modeSettings = Object.entries(mode)[0][1];
                    setting = Object.entries(modeSettings.find((o => stringServiceInstance.normalizeSettingName(Object.keys(o)[0]) === stringServiceInstance.normalizeSettingName(settingName))))[0][1];
                }
            }));
            return setting;
        })).catch((error => {
            console.error("Values of this setting could not be return.");
            return setting;
        }));
    }
    addSettingCustomValue=(settingName, newIndex, newValue) => {
        let jsonIsEdited = false;
        return localStorageServiceInstance.getItem(JSON_NAME).then((result => {
            let json = result;
            json.modes.forEach((mode => {
                if (Object.keys(mode)[0] === json.selectedMode) {
                    let modeSettings = Object.entries(mode)[0][1];
                    let setting = Object.entries(modeSettings.find((o => stringServiceInstance.normalizeSettingName(Object.keys(o)[0]) === stringServiceInstance.normalizeSettingName(settingName))))[0][1];
                    let values = setting.values.split(",");
                    if (setting) {
                        values[3] = newValue;
                        setting.valueSelected = newIndex;
                        setting.values = values.toString();
                        localStorageServiceInstance.setItem(JSON_NAME, json);
                        pendingNewCustomValueSetting = stringServiceInstance.normalizeSettingName(settingName);
                        jsonIsEdited = true;
                    }
                }
            }));
            return jsonIsEdited;
        })).catch((error => {
            console.error("The custom value of this setting could not be saved.");
            return jsonIsEdited;
        }));
    };
}

"use strict";

let pauseServiceIsInstantiated;

class PauseService {
    settingsServices=[];
    constructor() {
        if (pauseServiceIsInstantiated) {
            throw new Error("PauseService is already instantiated.");
        }
        pauseServiceIsInstantiated = true;
        this.settingsServices = [ ...globalSettingsServices ];
    }
    pauseSettings=currentSettings => {
        const settings = JSON.parse(currentSettings);
        settings.forEach((setting => {
            let settingValues = Object.values(setting)[0];
            this.settingsServices.forEach((settingsService => {
                if (settingsService.name === Object.keys(setting)[0]) {
                    settingsService.value = this.getSelectedValue(settingValues);
                }
                settingsService.instanceService(DEFAULT_VALUE);
            }));
        }));
    };
    getSelectedValue=setting => setting.values.split(",")[setting.valueSelected];
    playSettings=() => {
        this.settingsServices.forEach((settingsService => {
            settingsService.instanceService(settingsService.value);
        }));
    };
}

"use strict";

let routeServiceIsInstantiated;

class RouteService {
    currentRoute;
    historyRoute=[];
    toolbar=null;
    routes=[ PAGE_HOME, PAGE_MODES, PAGE_SETTINGS, PAGE_EDIT_SETTING ];
    constructor() {
        if (routeServiceIsInstantiated) {
            throw new Error("RouteService is already instantiated.");
        }
        routeServiceIsInstantiated = true;
    }
    initPages=(root, shouldLoad = false) => {
        this.toolbar = root;
        return localStorageServiceInstance.getItem("current-route").then((result => {
            if (this.routes.some((route => result === route))) {
                this.navigate(result, shouldLoad, this.toolbar);
                return result;
            } else {
                this.navigate(PAGE_HOME, false, this.toolbar);
                return PAGE_HOME;
            }
        }));
    };
    navigate=(newRoute, shouldLoad = false, root) => {
        this.toolbar = root;
        if (shouldLoad) {
            this.loadRoute(newRoute, this.toolbar);
            this.setCurrentRoute(newRoute, this.toolbar);
        } else if (newRoute !== this.currentRoute) {
            this.routes.forEach((route => {
                if (route === newRoute) {
                    this.loadRoute(route, this.toolbar);
                } else if (route === this.currentRoute) {
                    this.toolbar.querySelector(`app-${route}`)?.remove();
                }
            }));
            this.setCurrentRoute(newRoute, this.toolbar);
        }
    };
    setHistoryAndHeader=(newRoute, root) => {
        this.toolbar = root;
        const header = this.toolbar.querySelector("#header");
        switch (newRoute) {
          case PAGE_HOME:
            {
                routeServiceInstance.historyRoute = [];
                header?.setAttribute("data-display", "primary");
                header?.setAttribute("data-page-title", "");
                header?.setAttribute("data-prev-btn", "");
                break;
            }

          case PAGE_SETTINGS:
            {
                routeServiceInstance.historyRoute = [ PAGE_HOME ];
                header?.setAttribute("data-display", "secondary");
                header?.setAttribute("data-page-title", "pageTitleSettings");
                header?.setAttribute("data-page-icon", "Settings");
                header?.setAttribute("data-prev-btn", "backToHome");
                break;
            }

          case PAGE_EDIT_SETTING:
            {
                routeServiceInstance.historyRoute = [ PAGE_HOME, PAGE_SETTINGS ];
                header?.setAttribute("data-display", "secondary");
                header?.setAttribute("data-page-title", "pageTitleEditSetting");
                header?.setAttribute("data-page-icon", "Settings");
                header?.setAttribute("data-prev-btn", "backToSettings");
                break;
            }

          case PAGE_MODES:
            {
                routeServiceInstance.historyRoute = [ PAGE_HOME ];
                header?.setAttribute("data-display", "secondary");
                header?.setAttribute("data-page-title", "pageTitleModes");
                header?.setAttribute("data-page-icon", "");
                header?.setAttribute("data-prev-btn", "backToHome");
                break;
            }
        }
    };
    loadRoute=(route, root) => {
        this.toolbar = root;
        const element = `<app-${route}></app-${route}>`;
        this.toolbar.insertAdjacentHTML("beforeend", element);
        const page = this.toolbar.querySelector(`app-${route}`);
        i18nServiceInstance.translate(page);
    };
    setCurrentRoute=(route, root) => {
        this.setHistoryAndHeader(route, root);
        this.currentRoute = route;
        localStorageServiceInstance.setItem("current-route", route);
    };
}

"use strict";

let capitalLettersServiceIsInstantiated;

class CapitalLettersService {
    constructor() {
        if (capitalLettersServiceIsInstantiated) {
            throw new Error("CapitalLettersService is already instantiated.");
        }
        capitalLettersServiceIsInstantiated = true;
    }
    setCapitalLetters=value => {
        let styleCapitalLetters = "";
        switch (value) {
          case "uppercase":
            styleCapitalLetters = `\n\t\t\t\t*:not(${APP_NAME}), *:not(${APP_NAME})::before, *:not(${APP_NAME})::after {\n\t\t\t\t\ttext-transform: uppercase !important;\n\t\t\t\t}\n\t\t\t`;
            stylesServiceInstance.setStyle("capital-letters", styleCapitalLetters);
            break;

          case "capitalize":
            styleCapitalLetters = `\n\t\t\t\t*:not(${APP_NAME}), *:not(${APP_NAME})::before, *:not(${APP_NAME})::after {\n\t\t\t\t\ttext-transform: capitalize !important;\n\t\t\t\t}\n\t\t\t`;
            stylesServiceInstance.setStyle("capital-letters", styleCapitalLetters);
            break;

          default:
            stylesServiceInstance.removeStyle("capital-letters");
            break;
        }
    };
}

"use strict";

class BodySelectorService {
    getBodyElements() {
        return document.body.querySelectorAll(`:not(${APP_NAME},${BODY_ELEMENTS_FILTER})`);
    }
    getTextNodes(element) {
        const textNodes = [];
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
            acceptNode: node => node.nodeValue.trim() !== "" ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
        });
        while (walker.nextNode()) {
            textNodes.push(walker.currentNode);
        }
        return textNodes;
    }
    isAlreadyEdited(node, className) {
        return node.parentNode instanceof HTMLElement && node.parentNode.classList.contains(className);
    }
    resetToDefaultBody=classToDelete => {
        const spans = document.querySelectorAll(classToDelete.map((c => `.${c}`)).join(", "));
        spans.forEach((span => {
            const textNode = document.createTextNode(span.textContent);
            span.replaceWith(textNode);
        }));
        const body = document.body;
        this.concatTextNodes(body);
    };
    concatTextNodes=element => {
        let child = element.firstChild;
        while (child) {
            if (child.nodeType === Node.ELEMENT_NODE) {
                this.concatTextNodes(child);
            }
            if (child.nodeType === Node.TEXT_NODE) {
                while (child.nextSibling && child.nextSibling.nodeType === Node.TEXT_NODE) {
                    child.textContent += child.nextSibling.textContent;
                    child.parentNode.removeChild(child.nextSibling);
                }
            }
            child = child.nextSibling;
        }
    };
}

"use strict";

let clearlyLinksServiceIsInstantiated;

class ClearlyLinksService {
    constructor() {
        if (clearlyLinksServiceIsInstantiated) {
            throw new Error("ClearlyLinksService is already instantiated.");
        }
        clearlyLinksServiceIsInstantiated = true;
    }
    setClearlyLinks=value => {
        let styleClearlyLinks = "";
        switch (value) {
          case "bold_underline":
            styleClearlyLinks = `\n\t\t\t\t\ta:any-link {\n\t\t\t\t\t\tfont-weight: bold !important;\n\t\t\t\t\t\ttext-decoration: underline !important;\n\t\t\t\t\t}`;
            stylesServiceInstance.setStyle("clearly-links", styleClearlyLinks);
            this.resetInverseBorder();
            break;

          case "bold_boxed":
            styleClearlyLinks = `\n\t\t\t\t\ta:any-link {\n\t\t\t\t\t\tfont-weight: bold !important;\n\t\t\t\t\t\tborder: 2px solid black !important;\n\t\t\t\t\t}`;
            stylesServiceInstance.setStyle("clearly-links", styleClearlyLinks);
            this.applyInverseBorder();
            break;

          default:
            stylesServiceInstance.removeStyle("clearly-links");
            this.resetInverseBorder();
            break;
        }
    };
    applyInverseBorder=() => {
        const elements = document.querySelectorAll("a");
        elements.forEach((element => {
            const bgColor = this.getEffectiveBackgroundColor(element);
            const rgb = bgColor.match(/\d+/g);
            if (rgb) {
                const hex = rgb.map((x => ("0" + parseInt(x).toString(16)).slice(-2))).join("");
                const invertedColor = this.invertedColor(hex);
                element.style.setProperty("border-color", invertedColor, "important");
            }
        }));
    };
    getEffectiveBackgroundColor=element => {
        let currentElement = element;
        while (currentElement) {
            const bgColor = window.getComputedStyle(currentElement).backgroundColor;
            const rgba = bgColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+),?\s*(\d*\.?\d+)?\)/);
            if (rgba) {
                const alpha = rgba[4] ? parseFloat(rgba[4]) : 1;
                if (alpha !== 0) {
                    return bgColor;
                }
            }
            currentElement = currentElement.parentElement;
        }
        return "rgb(255, 255, 255)";
    };
    invertedColor=hex => {
        hex = hex.replace("#", "");
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);
        const invertedR = 255 - r;
        const invertedG = 255 - g;
        const invertedB = 255 - b;
        const invertedHex = ((1 << 24) + (invertedR << 16) + (invertedG << 8) + invertedB).toString(16).slice(1).toUpperCase();
        return `#${invertedHex}`;
    };
    resetInverseBorder=() => {
        const elements = document.querySelectorAll("a");
        elements.forEach((element => {
            element.style.removeProperty("borderColor");
        }));
    };
}

"use strict";

let clickFaciliteServiceIsInstantiated;

class ClickFaciliteService {
    selectedElt;
    delay;
    isClicking=false;
    clickableElements=[ "A", "INPUT", "SELECT", "OPTION", "TEXTAREA", "LABEL", "BUTTON" ];
    timer=null;
    handlerClickFacilite;
    constructor() {
        if (clickFaciliteServiceIsInstantiated) {
            throw new Error("ClickFaciliteService is already instantiated.");
        }
        clickFaciliteServiceIsInstantiated = true;
        this.handlerClickFacilite = this.createHandlerClickFacilite();
    }
    setClickFacilite=value => {
        let paramName = value.split("_")[0];
        this.delay = parseInt(value.split("_")[1]?.replace(/\D/g, ""), 10) * 1e3;
        switch (paramName) {
          case CLICK_FACILITE_BIG_ZONE:
            {
                this.resetEventClick();
                this.enlargeClickableElements();
                scrollAspectServiceInstance.setScrollAspect("big_black");
                break;
            }

          case CLICK_FACILITE_LONG_CLICK:
            {
                this.resetEventClick();
                this.enlargeClickableElements();
                scrollAspectServiceInstance.setScrollAspect("big_black");
                this.longClick();
                break;
            }

          case CLICK_FACILITE_AUTO_CLICK:
            {
                this.resetEventClick();
                this.enlargeClickableElements();
                scrollAspectServiceInstance.setScrollAspect("big_black");
                this.autoClick();
                break;
            }

          default:
            {
                scrollAspectServiceInstance.setScrollAspect(DEFAULT_VALUE);
                scrollTypeServiceInstance.setScrollType(DEFAULT_VALUE);
                this.resetEventClick();
                this.resetEnlargeClickableElements();
                break;
            }
        }
    };
    getClickableElt=event => {
        let pointedElt = event.target;
        let closestPointedElt = pointedElt.closest(this.clickableElements.join(","));
        return this.clickableElements.includes(pointedElt.nodeName) ? pointedElt : closestPointedElt ? closestPointedElt : pointedElt;
    };
    longClick=() => {
        document.addEventListener("click", this.handlerClickFacilite);
        document.addEventListener("mousedown", this.handlerClickFacilite);
        document.addEventListener("mouseup", this.handlerClickFacilite);
    };
    autoClick=() => {
        document.addEventListener("mouseover", this.handlerClickFacilite);
        document.addEventListener("mouseout", this.handlerClickFacilite);
    };
    resetEventClick=() => {
        document.removeEventListener("click", this.handlerClickFacilite);
        document.removeEventListener("mouseover", this.handlerClickFacilite);
        document.removeEventListener("mouseout", this.handlerClickFacilite);
        document.removeEventListener("mousedown", this.handlerClickFacilite);
        document.removeEventListener("mouseup", this.handlerClickFacilite);
    };
    doClick=elt => {
        if (this.clickableElements.includes(elt.nodeName)) {
            switch (elt.nodeName) {
              case "A":
              case "AREA":
                this.clickLink(elt);
                break;

              case "INPUT":
                this.clickInput(elt);
                break;

              case "SELECT":
              case "TEXTAREA":
                elt.focus();
                break;

              case "OPTION":
                this.selectOption(elt);
                break;

              case "LABEL":
                document.getElementById(elt.htmlFor).click();
                break;

              default:
                elt.click();
                break;
            }
        } else if (elt.onclick && elt.onclick !== null) {
            elt.onclick();
        } else {
            elt.click();
        }
    };
    clickLink=elt => {
        if (elt.href && elt.href !== "") {
            window.location = elt.href;
        }
    };
    clickInput=elt => {
        elt.focus();
        switch (elt.type) {
          case "radio":
            elt.checked = true;
            break;

          case "checkbox":
            elt.checked = !elt.checked;
            break;
        }
    };
    selectOption=elt => {
        let options = elt.closest("SELECT")?.options;
        for (var i = 0; i < options.length; i++) {
            if (options[i].text === elt.text) {
                options[i].selected = true;
                elt.focus();
            } else {
                options[i].selected = false;
            }
        }
    };
    createHandlerClickFacilite=() => event => {
        switch (event.type) {
          case "click":
            event.preventDefault();
            break;

          case "mousedown":
          case "mouseover":
            this.setTimeoutClick(event);
            break;

          case "mouseup":
          case "mouseout":
            this.clearTimeout();
            break;
        }
    };
    setTimeoutClick=event => {
        this.timer = setTimeout((() => {
            this.doClick(this.getClickableElt(event));
        }), this.delay);
    };
    clearTimeout=() => {
        if (this.timer !== null) {
            clearTimeout(this.timer);
        }
    };
    enlargeClickableElements=() => {
        const styleId = "click-facilite-enlarge-style";
        if (!document.getElementById(styleId)) {
            const style = document.createElement("style");
            style.id = styleId;
            style.innerHTML = `\n\t\t\t\t.click-facilite-enlarged {\n\t\t\t\t\tpadding: 1.375rem !important;\n\t\t\t\t\tdisplay: inline-block;\n\t\t\t\t}\n\t\t\t\ta.click-facilite-enlarged:hover {\n\t\t\t\t\toutline: 2px solid currentColor !important;\n\t\t\t\t\tfilter: drop-shadow(0px 0px 5px #ffffff);\n\t\t\t\t}\n\t\t\t`;
            document.head.appendChild(style);
        }
        document.querySelectorAll("a[href], button").forEach((el => {
            el.classList.add("click-facilite-enlarged");
        }));
    };
    resetEnlargeClickableElements=() => {
        document.querySelectorAll(".click-facilite-enlarged").forEach((el => {
            el.classList.remove("click-facilite-enlarged");
        }));
        const style = document.getElementById("click-facilite-enlarge-style");
        if (style) {
            style.remove();
        }
    };
}

"use strict";

let colorContrastServiceIsInstantiated;

class ColorContrastService {
    colorContrastDictionnary=[ {
        name: DEFAULT_VALUE,
        cursor: DEFAULT_VALUE,
        focus: DEFAULT_VALUE,
        scroll: DEFAULT_VALUE,
        link: DEFAULT_VALUE
    }, {
        name: "reinforcedContrasts",
        cursor: "bigCursor_black",
        focus: "big_black",
        scroll: "big_black",
        link: "darkblue_orange_brown"
    }, {
        name: "ivory_black",
        cursor: "bigCursor_ivory",
        focus: "big_ivory",
        scroll: "big_ivory",
        link: "lightblue_orange_lightgreen"
    }, {
        name: "black_ivory",
        cursor: "bigCursor_black",
        focus: "big_black",
        scroll: "big_black",
        link: "darkblue_orange_brown"
    }, {
        name: "white_red",
        cursor: "bigCursor_white",
        focus: "big_white",
        scroll: "big_white",
        link: "yellow_darkblue_lightgreen"
    }, {
        name: "black_yellow",
        cursor: "bigCursor_black",
        focus: "big_black",
        scroll: "big_black",
        link: "darkblue_purple_darkgreen"
    }, {
        name: "white_blue",
        cursor: "bigCursor_white",
        focus: "big_white",
        scroll: "big_white",
        link: "yellow_orange_lightgreen"
    }, {
        name: "yellow_blue",
        cursor: "bigCursor_yellow",
        focus: "big_yellow",
        scroll: "big_yellow",
        link: "white_darkgreen_lightgreen"
    }, {
        name: "black_green",
        cursor: "bigCursor_black",
        focus: "big_black",
        scroll: "big_black",
        link: "yellow_orange_blue"
    } ];
    matrixFilter=`\n\t\t0.8,   0.2,   0,     0, 0\n    0.258, 0.742, 0,     0, 0\n    0,     0.142, 0.858, 0, 0\n    0,     0,     0,     1, 0`;
    svgFilterDaltonism=`<svg xmlns="http://www.w3.org/2000/svg"><filter id="daltonism"><feColorMatrix in="SourceGraphic" type="matrix" values="${this.matrixFilter.replace(/\s+/g, " ").trim()}"/></filter></svg>`;
    styleFilterDaltonism=`\n\t\thtml body > *:not(${APP_NAME}) {\n\t\t\tfilter: url('data:image/svg+xml;utf8,${this.svgFilterDaltonism}#daltonism');\n\t\t}\n\t`;
    constructor() {
        if (colorContrastServiceIsInstantiated) {
            throw new Error("ColorContrastService is already instantiated.");
        }
        colorContrastServiceIsInstantiated = true;
    }
    setColorsContrasts=value => {
        stylesServiceInstance.removeStyle("color-contrast");
        stylesServiceInstance.removeStyle("filter-daltonism");
        this.setServices(DEFAULT_VALUE);
        switch (value) {
          case DEFAULT_VALUE:
            break;

          case "daltonism":
            stylesServiceInstance.setStyle("filter-daltonism", this.styleFilterDaltonism);
            break;

          case "reinforcedContrasts":
          default:
            let color;
            let backgroundColor;
            if (value === "reinforcedContrasts") {
                color = "#000";
                backgroundColor = "#fff";
                this.setServices("reinforcedContrasts");
            } else {
                color = value?.split("_")[0];
                backgroundColor = value?.split("_")[1];
                this.setServices(`${color}_${backgroundColor}`);
            }
            this.setColorContrastStyle(color, backgroundColor);
            break;
        }
    };
    setColorContrastStyle=(color, backgroundColor) => {
        let styleColorContrast = `\n\t\t\t*:not(.${PREFIX}container-buttons) {\n\t\t\t\tcolor: ${color} !important;\n\t\t\t\tbackground-color: ${backgroundColor} !important;\n\t\t\t}\n\n\t\t\tfieldset,\n\t\t\tbutton {\n\t\t\t\tborder-color: ${color} !important;\n\t\t\t}\n\n\t\t\tinput, td, th {\n\t\t\t\tborder: 2px solid ${color} !important;\n\t\t\t}\n\n\t\t\ttd, th {\n\t\t\t\tpadding: .2em !important;\n\t\t\t}\n\n\t\t\ttable {\n\t\t\t\tborder-collapse: collapse !important;\n\t\t\t}\n\t\t`;
        stylesServiceInstance.setStyle("color-contrast", styleColorContrast);
    };
    setServices=value => {
        const colorParams = this.colorContrastDictionnary.find((o => o.name === value));
        cursorAspectServiceInstance.setCursor(colorParams?.cursor);
        focusAspectServiceInstance.setFocus(colorParams?.focus);
        scrollAspectServiceInstance.setScrollAspect(colorParams?.scroll);
        linkStyleServiceInstance.setLinkStyle(colorParams?.link);
    };
}

"use strict";

let colorReadServiceIsInstantiated;

const COLOR_READ_BLOCK_SELECTOR = "p, li, blockquote, td, th, h1, h2, h3, h4, h5, h6, dd, dt";

const COLOR_READ_SECTION_ATTR = "data-cplus-cr-section";

const COLOR_READ_ORIGINAL_ATTR = "data-cplus-cr-original";

const COLOR_READ_ARMED_ATTR = "data-cplus-cr-armed";

const COLOR_READ_PART_ATTR = "data-cplus-cr-part";

const COLOR_READ_SPLIT_ATTR = "data-cplus-cr-split";

const COLOR_READ_STYLE_ARMED = "color-read-armed";

const COLOR_READ_ARMED_CSS = `\nhtml[${COLOR_READ_ARMED_ATTR}] :is(${COLOR_READ_BLOCK_SELECTOR}) {\n\tcursor: pointer;\n}\nhtml[${COLOR_READ_ARMED_ATTR}] [${COLOR_READ_SECTION_ATTR}]:not([${COLOR_READ_PART_ATTR}]):hover,\nhtml[${COLOR_READ_ARMED_ATTR}] [${COLOR_READ_SPLIT_ATTR}]:hover {\n\toutline: 2px dashed currentColor;\n\toutline-offset: 2px;\n}\n`;

const COLOR_READ_STYLE_ID_ATTR = "data-cplus-cr-style";

const COLOR_READ_STYLE = "color-read";

const COLOR_READ_BASE_CSS = `\n[${COLOR_READ_SECTION_ATTR}],\n[${COLOR_READ_SECTION_ATTR}] :where(span) {\n\tcolor: inherit !important;\n\tletter-spacing: inherit !important;\n\tline-height: inherit !important;\n\tword-spacing: inherit !important;\n}\n`;

const ColorMode = Object.freeze({
    OFF: "none",
    SPLIT_SYLLABLES: "splitSyllables",
    COLOR_SYLLABLES: "colorSyllables",
    COLOR_DARK_BG: "darkBgColor",
    COLOR_LIGHT_BG: "lightBgColor"
});

const ClickScope = Object.freeze({
    WORD: "word",
    SENTENCE: "sentence",
    PARAGRAPH: "paragraph",
    ALL: "all"
});

const COLOR_READ_COLORS_STORAGE_KEY = "color-read-profile-colors";

const COLOR_READ_ACTIONS = {
    splitSyllables: ColorMode.SPLIT_SYLLABLES,
    colorSyllables: ColorMode.COLOR_SYLLABLES,
    darkBgColor: ColorMode.COLOR_DARK_BG,
    lightBgColor: ColorMode.COLOR_LIGHT_BG
};

const SCOPES = new Set(Object.values(ClickScope));

const COLOR_READ_IGNORE_INTERACTIVE_SELECTOR = 'input, textarea, select, option, [contenteditable="true"]';

const COLOR_READ_ACTIONABLE_SELECTOR = "a[href], button, label, summary, [onclick], " + '[role="button"], [role="link"], [role="tab"], [role="menuitem"], ' + '[role="menuitemcheckbox"], [role="menuitemradio"], [role="checkbox"], ' + '[role="radio"], [role="switch"], [role="option"]';

const COLOR_READ_SKIP_TEXT_SELECTOR = `svg, script, style, noscript, textarea, select, option, [contenteditable="true"], [${COLOR_READ_SECTION_ATTR}]`;

const isColorReadElement = node => node?.nodeType === Node.ELEMENT_NODE;

class ColorReadService {
    mode=ColorMode.OFF;
    scope=ClickScope.WORD;
    options={};
    abortCtrl=null;
    activeSections=new Set;
    splitElements=new Set;
    styleIds=new Map;
    colorOverrides={};
    colorOverridesLoaded=false;
    currentModeName="";
    onClickBound=ev => {
        if (ev instanceof MouseEvent) {
            this.onClick(ev);
        }
    };
    onContextMenuBound=ev => {
        if (!(ev instanceof MouseEvent)) {
            return;
        }
        const rawTarget = ev.target;
        if (!isColorReadElement(rawTarget)) {
            return;
        }
        if (this.shouldIgnoreColorReadTarget(rawTarget)) {
            return;
        }
        this.dismissActiveAlteration(ev, "preventDefault");
    };
    onKeyDownBound=ev => {
        if (!(ev instanceof KeyboardEvent) || ev.key !== "Escape") {
            return;
        }
        const rawTarget = ev.target;
        if (isColorReadElement(rawTarget) && this.shouldIgnoreColorReadTarget(rawTarget)) {
            return;
        }
        this.dismissActiveAlteration(ev, "full");
    };
    constructor() {
        if (colorReadServiceIsInstantiated) {
            throw new Error("ColorReadService is already instantiated.");
        }
        colorReadServiceIsInstantiated = true;
    }
    setColorRead=value => {
        this.loadColorOverrides(true).then(this.refreshActiveColors);
        if (value === DEFAULT_VALUE) {
            this.restoreAll();
            this.disarm();
            this.mode = ColorMode.OFF;
            this.scope = ClickScope.WORD;
            return;
        }
        const parsed = this.parseSettingValue(value);
        if (!parsed.supported) {
            this.restoreAll();
            this.disarm();
            this.mode = ColorMode.OFF;
            this.scope = ClickScope.WORD;
            return;
        }
        const same = this.mode === parsed.mode && this.scope === parsed.scope && this.abortCtrl !== null;
        if (same) {
            this.applyStyleLast();
            return;
        }
        this.restoreAll();
        this.disarm();
        this.mode = parsed.mode;
        this.scope = parsed.scope;
        this.arm();
    };
    loadColorOverrides=(force = false) => {
        if (this.colorOverridesLoaded && !force) {
            return Promise.resolve();
        }
        return Promise.all([ localStorageServiceInstance.getItem("selectedModeName"), localStorageServiceInstance.getItem(JSON_NAME), localStorageServiceInstance.getItem(COLOR_READ_COLORS_STORAGE_KEY) ]).then((([modeName, json, stored]) => {
            this.currentModeName = modeName || json?.selectedMode || "";
            this.colorOverrides = stored ?? {};
            this.colorOverridesLoaded = true;
        })).catch((() => {
            this.currentModeName = "";
            this.colorOverrides = {};
            this.colorOverridesLoaded = true;
        }));
    };
    getRuleKey=rule => {
        if (Array.isArray(rule?.phonemes) && rule.phonemes.length > 0) {
            return rule.phonemes.join("|");
        }
        return rule?.phonetics ?? "";
    };
    getRuleExample=rule => {
        if (rule?.exampleKey) {
            return i18nServiceInstance.getMessage(rule.exampleKey);
        }
        return Array.isArray(rule?.example) ? rule.example.join(", ") : rule?.example ?? "";
    };
    getColorPalette=profileKey => profileKey === ColorMode.COLOR_DARK_BG ? DARK_BG_COLOR_PALETTE.colors : LIGHT_BG_COLOR_PALETTE.colors;
    toRule=(phoneme, color) => {
        const {defaultColors: defaultColors, ...rule} = structuredClone(phoneme);
        return {
            ...rule,
            color: color
        };
    };
    getProfileOverrides=profileKey => this.colorOverrides[this.currentModeName]?.[profileKey] ?? {};
    isDefaultRule=(profileKey, ruleKey) => PHONEMES.some((phoneme => !!phoneme.defaultColors?.[profileKey] && this.getRuleKey(phoneme) === ruleKey));
    getDefaultRules=profileKey => {
        const overrides = this.getProfileOverrides(profileKey);
        return PHONEMES.filter((phoneme => !!phoneme.defaultColors?.[profileKey])).map((phoneme => {
            const color = overrides[this.getRuleKey(phoneme)];
            return this.toRule(phoneme, typeof color === "string" ? color : phoneme.defaultColors[profileKey]);
        }));
    };
    hasDefaultEntry=(phoneme, profileKey) => typeof phoneme.defaultColors?.[profileKey] === "string";
    isListedRule=(profileKey, ruleKey) => PHONEMES.some((phoneme => this.hasDefaultEntry(phoneme, profileKey) && this.getRuleKey(phoneme) === ruleKey));
    getOtherDefaultRules=profileKey => {
        const overrides = this.getProfileOverrides(profileKey);
        return PHONEMES.filter((phoneme => this.hasDefaultEntry(phoneme, profileKey) && !phoneme.defaultColors[profileKey])).map((phoneme => {
            const color = overrides[this.getRuleKey(phoneme)];
            return this.toRule(phoneme, typeof color === "string" ? color : "");
        }));
    };
    getAddedRules=profileKey => {
        const rules = [];
        for (const [ruleKey, color] of Object.entries(this.getProfileOverrides(profileKey))) {
            if (typeof color !== "string" || this.isListedRule(profileKey, ruleKey)) {
                continue;
            }
            const phoneme = PHONEMES.find((item => this.getRuleKey(item) === ruleKey));
            if (phoneme) {
                rules.push(this.toRule(phoneme, color));
            }
        }
        return rules;
    };
    getColorProfile=profileKey => {
        const profile = structuredClone(profileKey === ColorMode.COLOR_DARK_BG ? DARK_BG_COLOR_PROFILE : LIGHT_BG_COLOR_PROFILE);
        const phonemesStep = profile.process?.find((step => step.function === "phonemes"));
        if (phonemesStep) {
            phonemesStep.format = [ ...this.getDefaultRules(profileKey), ...this.getOtherDefaultRules(profileKey), ...this.getAddedRules(profileKey) ];
        }
        return profile;
    };
    getAvailablePhonemes=profileKey => {
        const addedKeys = new Set(this.getAddedRules(profileKey).map((rule => this.getRuleKey(rule))));
        return PHONEMES.filter((phoneme => !this.hasDefaultEntry(phoneme, profileKey) && !addedKeys.has(this.getRuleKey(phoneme)))).map((phoneme => this.toRule(phoneme, "")));
    };
    setRuleColor=(profileKey, ruleKey, color) => {
        if (!ruleKey) {
            return Promise.resolve();
        }
        return this.loadColorOverrides().then((() => {
            const modeOverrides = this.colorOverrides[this.currentModeName] ?? {};
            this.colorOverrides = {
                ...this.colorOverrides,
                [this.currentModeName]: {
                    ...modeOverrides,
                    [profileKey]: {
                        ...modeOverrides[profileKey] ?? {},
                        [ruleKey]: color
                    }
                }
            };
            localStorageServiceInstance.setItem(COLOR_READ_COLORS_STORAGE_KEY, this.colorOverrides);
            this.refreshActiveColors();
        }));
    };
    resetColorOverrides=() => this.loadColorOverrides(true).then((() => {
        const {[this.currentModeName]: removed, ...others} = this.colorOverrides;
        this.colorOverrides = others;
        localStorageServiceInstance.setItem(COLOR_READ_COLORS_STORAGE_KEY, this.colorOverrides);
        this.refreshActiveColors();
    }));
    applyStyleLast=() => {
        if (!this.abortCtrl) {
            return;
        }
        stylesServiceInstance.removeStyle(COLOR_READ_STYLE);
        this.updateStyle();
    };
    refreshActiveColors=() => {
        if (this.mode !== ColorMode.COLOR_DARK_BG && this.mode !== ColorMode.COLOR_LIGHT_BG) {
            return;
        }
        if (!this.hasActiveAlteration() || !this.lcAvailable()) {
            return;
        }
        const user = this.resolveProfile().asUserProfile();
        for (const span of Array.from(this.activeSections)) {
            const original = span.getAttribute(COLOR_READ_ORIGINAL_ATTR);
            if (original === null) {
                continue;
            }
            this.renderSection(span, original, user);
        }
    };
    parseSettingValue(value) {
        const parts = value.split("_");
        const action = parts[0];
        const scopeStr = parts.length > 1 ? parts.slice(1).join("_") : ClickScope.WORD;
        const mode = COLOR_READ_ACTIONS[action];
        if (!mode || !SCOPES.has(scopeStr)) {
            return {
                supported: false,
                mode: ColorMode.OFF,
                scope: ClickScope.WORD
            };
        }
        return {
            supported: true,
            mode: mode,
            scope: scopeStr
        };
    }
    arm() {
        if (this.abortCtrl) {
            return;
        }
        this.abortCtrl = new AbortController;
        document.documentElement.setAttribute(COLOR_READ_ARMED_ATTR, "");
        stylesServiceInstance.setStyle(COLOR_READ_STYLE_ARMED, COLOR_READ_ARMED_CSS);
        this.applyStyleLast();
        const signal = this.abortCtrl.signal;
        document.addEventListener("click", this.onClickBound, {
            capture: true,
            signal: signal
        });
        document.addEventListener("contextmenu", this.onContextMenuBound, {
            capture: true,
            signal: signal
        });
        document.addEventListener("keydown", this.onKeyDownBound, {
            capture: true,
            signal: signal
        });
    }
    disarm() {
        if (this.abortCtrl) {
            this.abortCtrl.abort();
            this.abortCtrl = null;
        }
        document.documentElement.removeAttribute(COLOR_READ_ARMED_ATTR);
        stylesServiceInstance.removeStyle(COLOR_READ_STYLE_ARMED);
        stylesServiceInstance.removeStyle(COLOR_READ_STYLE);
        this.styleIds.clear();
    }
    lcAvailable() {
        return typeof JsonProfile !== "undefined" && typeof JsonProfile.from === "function";
    }
    rootSelector() {
        return this.options.rootSelector ?? COLOR_READ_BLOCK_SELECTOR;
    }
    shouldIgnoreColorReadTarget(el) {
        if (el.closest(`${APP_NAME}, #${CONTAINER_BUTTONS_ID}`)) {
            return true;
        }
        return el.closest(COLOR_READ_IGNORE_INTERACTIVE_SELECTOR) !== null;
    }
    hasActiveAlteration() {
        return this.activeSections.size > 0;
    }
    dismissActiveAlteration(ev, eventConsumption = "full") {
        if (!this.hasActiveAlteration()) {
            return false;
        }
        this.restoreAll();
        ev.preventDefault();
        if (eventConsumption === "full") {
            ev.stopPropagation();
        }
        return true;
    }
    onClick(ev) {
        const rawTarget = ev.target;
        if (!isColorReadElement(rawTarget)) {
            return;
        }
        if (this.shouldIgnoreColorReadTarget(rawTarget)) {
            return;
        }
        const actionable = rawTarget.closest(COLOR_READ_ACTIONABLE_SELECTOR);
        if (isColorReadElement(actionable)) {
            this.onActionableClick(ev, actionable);
            return;
        }
        if (this.scope === ClickScope.ALL) {
            if (this.dismissActiveAlteration(ev, "full") || !this.lcAvailable()) {
                return;
            }
            ev.preventDefault();
            ev.stopPropagation();
            this.transformAllBlocks();
            return;
        }
        if (this.scope === ClickScope.PARAGRAPH) {
            const block = rawTarget.closest(COLOR_READ_BLOCK_SELECTOR);
            const isTarget = isColorReadElement(block) && !block.closest(APP_NAME);
            if (!isTarget || this.isBlockColored(block)) {
                this.dismissActiveAlteration(ev, "full");
                return;
            }
            if (!this.lcAvailable()) {
                this.dismissActiveAlteration(ev, "full");
                return;
            }
            ev.preventDefault();
            ev.stopPropagation();
            this.restoreAll();
            if (block.isConnected) {
                this.transformElement(block);
            }
            return;
        }
        if (this.scope === ClickScope.WORD || this.scope === ClickScope.SENTENCE) {
            const position = this.resolveTextPosition(ev);
            if (!position || position.isColored || !this.lcAvailable()) {
                this.dismissActiveAlteration(ev, "full");
                return;
            }
            const hadAlteration = this.hasActiveAlteration();
            this.restoreAll();
            const range = this.resolveSegmentRange(position.block, position.offset);
            if (!range || range.collapsed || !range.toString().trim()) {
                if (hadAlteration) {
                    ev.preventDefault();
                    ev.stopPropagation();
                }
                return;
            }
            ev.preventDefault();
            ev.stopPropagation();
            this.transformRange(range);
        }
    }
    isBlockColored(block) {
        for (const span of Array.from(this.activeSections)) {
            if (block.contains(span) && !span.closest(COLOR_READ_ACTIONABLE_SELECTOR)) {
                return true;
            }
        }
        return false;
    }
    onActionableClick(ev, el) {
        if (this.isActionableColored(el)) {
            return;
        }
        ev.preventDefault();
        ev.stopPropagation();
        this.restoreAll();
        if (!el.isConnected || !this.lcAvailable()) {
            return;
        }
        if (this.scope === ClickScope.ALL) {
            this.transformAllBlocks();
            if (this.isActionableColored(el)) {
                return;
            }
        }
        this.transformTextNodes(el);
    }
    isActionableColored(el) {
        for (const span of Array.from(this.activeSections)) {
            if (el.contains(span) || span.contains(el)) {
                return true;
            }
        }
        return false;
    }
    transformTextNodes(el, user) {
        const textNodes = [];
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
        let n = walker.nextNode();
        while (n) {
            if (this.isColorableText(n)) {
                textNodes.push(n);
            }
            n = walker.nextNode();
        }
        const profileUser = user ?? this.resolveProfile().asUserProfile();
        for (const textNode of textNodes) {
            const range = document.createRange();
            range.selectNode(textNode);
            this.wrapTextRange(range, profileUser, true);
        }
        const actionables = Array.from(el.querySelectorAll(COLOR_READ_ACTIONABLE_SELECTOR));
        if (el.matches(COLOR_READ_ACTIONABLE_SELECTOR)) {
            actionables.push(el);
        }
        for (const actionable of actionables) {
            actionable.setAttribute(COLOR_READ_SPLIT_ATTR, "");
            this.splitElements.add(actionable);
        }
    }
    isColorableText(n) {
        return !!n.data.trim() && !n.parentElement?.closest(COLOR_READ_SKIP_TEXT_SELECTOR);
    }
    getCaretRangeFromPoint(x, y) {
        const doc = document;
        if (typeof doc.caretRangeFromPoint === "function") {
            return doc.caretRangeFromPoint(x, y);
        }
        const caretPos = document.caretPositionFromPoint?.(x, y);
        if (caretPos) {
            const r = document.createRange();
            r.setStart(caretPos.offsetNode, caretPos.offset);
            r.collapse(true);
            return r;
        }
        return null;
    }
    findSegmentBounds(text, offset, granularity) {
        try {
            const lang = document.documentElement.lang?.split(/[-_]/)?.[0] || "fr";
            const segmenter = new Intl.Segmenter(lang, {
                granularity: granularity
            });
            for (const segment of segmenter.segment(text)) {
                const segEnd = segment.index + segment.segment.length;
                if (offset >= segment.index && offset < segEnd) {
                    return {
                        start: segment.index,
                        end: segEnd
                    };
                }
            }
        } catch {
            return null;
        }
        return null;
    }
    rangeForSubstring(root, start, end) {
        if (start >= end) {
            return null;
        }
        const range = document.createRange();
        let counted = 0;
        let started = false;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
        let n = walker.nextNode();
        while (n) {
            const len = n.length;
            const nodeEnd = counted + len;
            if (!started && start < nodeEnd) {
                range.setStart(n, Math.max(0, start - counted));
                started = true;
            }
            if (started && end <= nodeEnd) {
                range.setEnd(n, Math.max(0, end - counted));
                return range;
            }
            counted = nodeEnd;
            n = walker.nextNode();
        }
        return started ? null : null;
    }
    resolveTextPosition(ev) {
        const caret = this.getCaretRangeFromPoint(ev.clientX, ev.clientY);
        if (!caret) {
            return null;
        }
        const node = caret.startContainer;
        const element = node.nodeType === Node.TEXT_NODE ? node.parentElement : node;
        const block = element?.closest(COLOR_READ_BLOCK_SELECTOR);
        if (!isColorReadElement(block) || block.closest(APP_NAME)) {
            return null;
        }
        const isColored = !!element.closest(`[${COLOR_READ_SECTION_ATTR}]`);
        const offset = this.getOriginalTextOffset(block, caret);
        return {
            block: block,
            offset: offset,
            isColored: isColored
        };
    }
    getOriginalTextOffset(root, caret) {
        let counted = 0;
        let lastSection = null;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
        let n = walker.nextNode();
        while (n) {
            const section = n.parentElement?.closest(`[${COLOR_READ_SECTION_ATTR}]`);
            if (section && root.contains(section)) {
                if (section !== lastSection) {
                    if (caret.comparePoint(n, 0) > 0) {
                        return counted;
                    }
                    counted += (section.getAttribute(COLOR_READ_ORIGINAL_ATTR) ?? "").length;
                    lastSection = section;
                }
            } else {
                if (n === caret.startContainer) {
                    return counted + caret.startOffset;
                }
                if (caret.comparePoint(n, 0) > 0) {
                    return counted;
                }
                counted += n.length;
            }
            n = walker.nextNode();
        }
        return counted;
    }
    resolveSegmentRange(block, offset) {
        if (!block.isConnected) {
            return null;
        }
        const text = block.textContent ?? "";
        if (!text.length) {
            return null;
        }
        const safeOffset = Math.min(offset, Math.max(0, text.length - 1));
        const granularity = this.scope === ClickScope.WORD ? "word" : "sentence";
        const bounds = this.findSegmentBounds(text, safeOffset, granularity);
        if (!bounds) {
            return null;
        }
        return this.rangeForSubstring(block, bounds.start, bounds.end);
    }
    wrapRange(range, span) {
        try {
            range.surroundContents(span);
            return true;
        } catch {
            return false;
        }
    }
    splitRangeByTextNodes(range) {
        const ranges = [];
        const walker = document.createTreeWalker(range.commonAncestorContainer, NodeFilter.SHOW_TEXT, null);
        let n = walker.nextNode();
        while (n) {
            if (range.intersectsNode(n) && this.isColorableText(n)) {
                const sub = document.createRange();
                sub.setStart(n, n === range.startContainer ? range.startOffset : 0);
                sub.setEnd(n, n === range.endContainer ? range.endOffset : n.length);
                if (!sub.collapsed && sub.toString().trim()) {
                    ranges.push(sub);
                }
            }
            n = walker.nextNode();
        }
        return ranges;
    }
    restoreDescendantSections(root) {
        const nodes = Array.from(root.querySelectorAll(`[${COLOR_READ_SECTION_ATTR}]`));
        for (const el of nodes) {
            if (isColorReadElement(el)) {
                this.restoreSection(el);
            }
        }
    }
    transformRange(range) {
        if (!this.lcAvailable()) {
            return;
        }
        const user = this.resolveProfile().asUserProfile();
        const isSingleText = range.startContainer === range.endContainer && range.startContainer.nodeType === Node.TEXT_NODE;
        if (isSingleText) {
            if (this.isColorableText(range.startContainer)) {
                this.wrapTextRange(range, user, false);
            }
            return;
        }
        for (const sub of this.splitRangeByTextNodes(range)) {
            this.wrapTextRange(sub, user, false);
        }
    }
    wrapTextRange(range, user, isPart) {
        const text = range.toString();
        const span = document.createElement("span");
        span.setAttribute(COLOR_READ_SECTION_ATTR, this.scope);
        if (isPart) {
            span.setAttribute(COLOR_READ_PART_ATTR, "");
        }
        span.setAttribute(COLOR_READ_ORIGINAL_ATTR, text);
        if (!this.wrapRange(range, span)) {
            return;
        }
        const sty = user.style || "";
        if (sty) {
            span.setAttribute("style", sty);
        }
        this.renderSection(span, text, user);
        this.activeSections.add(span);
    }
    renderSection(span, text, user) {
        span.innerHTML = user.toHTML(text, span);
        user.postProcessHTML(span);
        this.moveStylesToSheet(span);
    }
    moveStylesToSheet(section) {
        const knownStyles = this.styleIds.size;
        const elements = [ section, ...Array.from(section.querySelectorAll("[style]")) ];
        for (const el of elements) {
            const declarations = Array.from(el.style).map((property => `${property}: ${el.style.getPropertyValue(property)} !important;`)).join(" ");
            el.removeAttribute("style");
            if (!declarations) {
                continue;
            }
            if (!this.styleIds.has(declarations)) {
                this.styleIds.set(declarations, this.styleIds.size);
            }
            el.setAttribute(COLOR_READ_STYLE_ID_ATTR, String(this.styleIds.get(declarations)));
        }
        if (this.styleIds.size > knownStyles) {
            this.updateStyle();
        }
    }
    updateStyle() {
        const rules = Array.from(this.styleIds).map((([declarations, id]) => `[${COLOR_READ_STYLE_ID_ATTR}="${id}"] { ${declarations} }`));
        stylesServiceInstance.setStyle(COLOR_READ_STYLE, COLOR_READ_BASE_CSS + rules.join("\n"));
    }
    transformElement(el) {
        if (!this.lcAvailable()) {
            return;
        }
        this.restoreDescendantSections(el);
        this.transformTextNodes(el);
        el.setAttribute(COLOR_READ_SPLIT_ATTR, "");
        this.splitElements.add(el);
    }
    transformAllBlocks() {
        if (!this.lcAvailable()) {
            return;
        }
        const selector = this.rootSelector();
        const nodes = document.querySelectorAll(selector);
        const profile = this.resolveProfile();
        const user = profile.asUserProfile();
        for (const node of nodes) {
            if (!isColorReadElement(node) || node.closest(APP_NAME)) {
                continue;
            }
            if (node.parentElement?.closest(selector)) {
                continue;
            }
            this.restoreDescendantSections(node);
            this.transformTextNodes(node, user);
        }
    }
    restoreSection(span) {
        const original = span.getAttribute(COLOR_READ_ORIGINAL_ATTR);
        if (original === null) {
            return;
        }
        span.replaceWith(document.createTextNode(original));
        this.activeSections.delete(span);
    }
    restoreAll() {
        for (const span of Array.from(this.activeSections)) {
            this.restoreSection(span);
        }
        for (const el of Array.from(this.splitElements)) {
            el.removeAttribute(COLOR_READ_SPLIT_ATTR);
        }
        this.splitElements.clear();
    }
    buildDarkBgProfile() {
        return JsonProfile.from(this.withoutUncoloredRules(this.getColorProfile(ColorMode.COLOR_DARK_BG)));
    }
    buildLightBgProfile() {
        return JsonProfile.from(this.withoutUncoloredRules(this.getColorProfile(ColorMode.COLOR_LIGHT_BG)));
    }
    withoutUncoloredRules(profile) {
        const steps = profile.process ?? [];
        for (const step of steps) {
            if (Array.isArray(step.format)) {
                step.format = step.format.filter((rule => !!rule.color));
            }
        }
        return profile;
    }
    resolveProfile() {
        const separator = this.options.syllableSeparator ?? "·";
        if (this.mode === ColorMode.SPLIT_SYLLABLES) {
            return this.buildSeparatedSyllablesProfile(separator);
        }
        if (this.mode === ColorMode.COLOR_DARK_BG) {
            return this.buildDarkBgProfile();
        }
        if (this.mode === ColorMode.COLOR_LIGHT_BG) {
            return this.buildLightBgProfile();
        }
        return this.buildAlternatingColoredSyllablesProfile(this.options.colors ?? [ "#ea0000", "#0000e1" ]);
    }
    buildSeparatedSyllablesProfile(separator) {
        return JsonProfile.from({
            name: "C+ syllabes séparées",
            description: "",
            params: {
                SYLLABES_ECRITES: true,
                novice_reader: false,
                SYLLABES_LC: true
            },
            format: {
                line_spacing: 200,
                scale_width: 150
            },
            process: [ {
                separator: separator,
                function: "syllabes"
            } ]
        });
    }
    buildAlternatingColoredSyllablesProfile(colors) {
        const palette = colors.length >= 2 ? colors : [ "#ea0000", "#0000e1" ];
        const formatSyllables = palette.map((color => ({
            color: color,
            background: "#ffffff"
        })));
        return JsonProfile.from({
            name: "C+ syllabes colorées",
            description: "",
            params: {
                SYLLABES_ECRITES: true,
                novice_reader: true,
                SYLLABES_LC: true
            },
            format: {
                line_spacing: 150,
                scale_width: 150
            },
            process: [ {
                function: "alternsyllabes",
                format: formatSyllables
            }, {
                function: "phonemes",
                format: [ {
                    selection: [ "#", "verb_3p", "#_amb" ],
                    color: "#aaaaaa",
                    background: "#ffffff",
                    phonemes: [ "#", "verb_3p", "#_amb" ]
                } ]
            } ]
        });
    }
}

"use strict";

let deleteBackgroundImagesServiceIsInstantiated;

class DeleteBackgroundImagesService {
    listImgElements;
    classDeleteBackgroundImg=`${PREFIX}delete-background-img`;
    classDeleteForegroundImg=`${PREFIX}delete-foreground-img`;
    classSpanImage=`${PREFIX}delete-background-images__span`;
    styleDeleteBackgroundImages=`\n\t\t.${this.classDeleteBackgroundImg},\n\t\t.${this.classDeleteBackgroundImg}:before,\n\t\t.${this.classDeleteBackgroundImg}:after\n\t\t::not(.${TEXT_COLOR_SPAN_CLASS}) {\n\t\t\tbackground-image: none !important;\n\t\t\tbackground-color: white;\n\t\t\tcolor: black;\n\t\t}\n\n\t\t.${this.classDeleteBackgroundImg} * {\n\t\t\tcolor: black;\n\t\t}\n\t`;
    styleDeleteForegroundImages=`\n\t\t.${this.classSpanImage} {\n\t\t\tfont-size: 1rem;\n\t\t}\n\n\t\t.${this.classDeleteForegroundImg} {\n\t\t\tvisibility: hidden !important;\n\t\t}\n\t`;
    styleDeleteTransparencyEffects=`\n\t\t*, *::before, *::after {\n\t\t\topacity: 1 !important;\n\t\t\tfilter: none !important\n\t\t}\n\t`;
    constructor() {
        if (deleteBackgroundImagesServiceIsInstantiated) {
            throw new Error("DeleteBackgroundImagesService is already instantiated.");
        }
        deleteBackgroundImagesServiceIsInstantiated = true;
    }
    setDeleteBackgroundImages=value => {
        this.resetStyleDeleteBackground();
        if (value !== DEFAULT_VALUE) {
            this.setStyleDeleteBackground(value);
        }
    };
    setStyleDeleteBackground=value => {
        let styleToDelete = "";
        const arrayValues = value.match(/[A-Z]?[a-z]+/g);
        arrayValues.forEach((value => {
            switch (value.toLowerCase()) {
              case "background":
                styleToDelete += this.styleDeleteBackgroundImages;
                const allElements = Array.from(document.querySelectorAll(`*:not(${domServiceInstance.excludedElements})`));
                allElements.forEach((element => {
                    if (window.getComputedStyle(element).getPropertyValue("background-image") !== "none" || window.getComputedStyle(element, "::before").getPropertyValue("background-image") !== "none" || window.getComputedStyle(element, "::after").getPropertyValue("background-image") !== "none") {
                        element.classList.add(this.classDeleteBackgroundImg);
                    }
                }));
                break;

              case "foreground":
                styleToDelete += this.styleDeleteForegroundImages;
                const imgElements = document.querySelectorAll("img, svg, canvas, area");
                imgElements.forEach((element => {
                    element.classList.add(this.classDeleteForegroundImg);
                    let imageAlt = this.getAccessibleLabel(element);
                    if (imageAlt !== "") {
                        let spanImage = document.createElement("span");
                        spanImage.classList.add(this.classSpanImage);
                        spanImage.textContent = `${i18nServiceInstance.getMessage("textContentImageHidden")} ${imageAlt}`;
                        element.parentNode.insertBefore(spanImage, element);
                    }
                }));
                break;

              case "transparent":
                styleToDelete += this.styleDeleteTransparencyEffects;
                break;

              default:
                break;
            }
        }));
        stylesServiceInstance.setStyle("delete-background-images", styleToDelete);
    };
    getAccessibleLabel=element => {
        if (element.alt || element.ariaLabel || document.querySelector(`#${element.getAttribute("aria-labelledby")}`)?.textContent) {
            return element.alt || element.ariaLabel || document.querySelector(`#${element.getAttribute("aria-labelledby")}`)?.textContent;
        } else {
            let a11yLabel = [];
            if (element.querySelector("title")) {
                a11yLabel.push(element.querySelector("title").textContent);
            } else if (element.querySelector("desc")) {
                a11yLabel.push(element.querySelector("desc").textContent);
            } else if (element.querySelector("text")) {
                a11yLabel.push(element.querySelector("text").textContent);
            }
            return a11yLabel.join(" ");
        }
    };
    resetStyleDeleteBackground=() => {
        stylesServiceInstance.removeStyle("delete-background-images");
        document.querySelectorAll(`.${this.classSpanImage}`).forEach((element => {
            element.remove();
        }));
        document.querySelectorAll(`.${this.classDeleteForegroundImg}`).forEach((element => {
            element.classList.remove(this.classDeleteForegroundImg);
        }));
        document.querySelectorAll(`.${this.classDeleteBackgroundImg}`).forEach((element => {
            element.classList.remove(this.classDeleteBackgroundImg);
        }));
    };
}

"use strict";

let deleteLayoutServiceIsInstantiated;

class DeleteLayoutService {
    storedStyles=[];
    constructor() {
        if (deleteLayoutServiceIsInstantiated) {
            throw new Error("DeleteLayoutService is already instantiated.");
        }
        deleteLayoutServiceIsInstantiated = true;
    }
    setDeleteLayout=value => {
        this.storedStyles?.forEach((style => {
            style.parent.appendChild(style.stylesheet);
        }));
        if (value !== DEFAULT_VALUE) {
            const stylesheets = document.querySelectorAll('link[rel="stylesheet"], style');
            Array.from(stylesheets).filter((style => {
                if (!style.id.startsWith(PREFIX)) {
                    const storedStyle = {
                        stylesheet: style,
                        parent: style.parentElement
                    };
                    this.storedStyles.push(storedStyle);
                    style.remove();
                }
            }));
        }
    };
}

"use strict";

let focusAspectServiceIsInstantiated;

class FocusAspectService {
    constructor() {
        if (focusAspectServiceIsInstantiated) {
            throw new Error("FocusAspectService is already instantiated.");
        }
        focusAspectServiceIsInstantiated = true;
    }
    setFocus=value => {
        if (value === DEFAULT_VALUE) {
            stylesServiceInstance.removeStyle("focus-aspect");
        } else if (value) {
            const [size, color] = value.split("_");
            const styleFocusSize = size !== DEFAULT_VALUE ? `outline-width: ${size === "big" ? FOCUS_SIZE_BIG : FOCUS_SIZE_HUGE} !important;` : "";
            const styleFocusColor = color !== DEFAULT_VALUE ? `outline-color: ${color} !important;` : "";
            let styleFocus = `\n\t\t\t\t*:focus, *:focus-visible {\n\t\t\t\t\toutline-style: solid !important;\n\t\t\t\t\t${styleFocusSize}\n\t\t\t\t\t${styleFocusColor}\n\t\t\t\t}\n\t\t\t`;
            stylesServiceInstance.setStyle("focus-aspect", styleFocus);
        }
    };
}

"use strict";

let fontFamilyServiceIsInstantiated;

class FontFamilyService {
    fontDictionnary=[ {
        name: "AccessibleDfA",
        size: "82.5%",
        folder: "accessibleDfA",
        generic: "serif",
        files: [ {
            name: "AccessibleDfA-VF.woff2",
            style: "normal",
            weight: "700"
        }, {
            name: "AccessibleDfA-VF.woff2",
            style: "italic",
            weight: "400"
        }, {
            name: "AccessibleDfA-VF.woff2",
            style: "normal",
            weight: "400"
        } ]
    }, {
        name: "B612Mono",
        size: "75%",
        folder: "B612",
        generic: "monospace",
        files: [ {
            name: "B612Mono-Bold.woff2",
            style: "normal",
            weight: "700"
        }, {
            name: "B612Mono-BoldItalic.woff2",
            style: "italic",
            weight: "700"
        }, {
            name: "B612Mono-Italic.woff2",
            style: "italic",
            weight: "400"
        }, {
            name: "B612Mono-Regular.woff2",
            style: "normal",
            weight: "400"
        } ]
    }, {
        name: "BelleAllure",
        size: "80%",
        folder: "BelleAllure",
        generic: "cursive",
        files: [ {
            name: "BelleAllureCM-Fin.woff2",
            style: "normal",
            weight: "400"
        }, {
            name: "BelleAllureCM-Gros.woff2",
            style: "normal",
            weight: "700"
        } ]
    }, {
        name: "LexendDeca",
        size: "92%",
        folder: "lexendDeca",
        generic: "sans-serif",
        files: [ {
            name: "LexendDeca-Black.woff2",
            style: "normal",
            weight: "900"
        }, {
            name: "LexendDeca-Bold.woff2",
            style: "normal",
            weight: "700"
        }, {
            name: "LexendDeca-ExtraBold.woff2",
            style: "normal",
            weight: "800"
        }, {
            name: "LexendDeca-ExtraLight.woff2",
            style: "normal",
            weight: "200"
        }, {
            name: "LexendDeca-Light.woff2",
            style: "normal",
            weight: "300"
        }, {
            name: "LexendDeca-Medium.woff2",
            style: "normal",
            weight: "500"
        }, {
            name: "LexendDeca-Regular.woff2",
            style: "normal",
            weight: "400"
        }, {
            name: "LexendDeca-SemiBold.woff2",
            style: "normal",
            weight: "600"
        }, {
            name: "LexendDeca-Thin.woff2",
            style: "normal",
            weight: "100"
        } ]
    }, {
        name: "Luciole",
        size: "87.5%",
        folder: "luciole",
        generic: "sans-serif",
        files: [ {
            name: "Luciole-Bold-Italic.woff2",
            style: "italic",
            weight: "700"
        }, {
            name: "Luciole-Bold.woff2",
            style: "normal",
            weight: "700"
        }, {
            name: "Luciole-Regular-Italic.woff2",
            style: "italic",
            weight: "400"
        }, {
            name: "Luciole-Regular.woff2",
            style: "normal",
            weight: "400"
        } ]
    }, {
        name: "SylexiadSans",
        size: "122.5%",
        folder: "sylexiadSans",
        generic: "sans-serif",
        files: [ {
            name: "SylexiadSansMedium-BoldItalic.woff2",
            style: "italic",
            weight: "700"
        }, {
            name: "SylexiadSansMedium-Bold.woff2",
            style: "normal",
            weight: "700"
        }, {
            name: "SylexiadSansMedium-Italic.woff2",
            style: "italic",
            weight: "400"
        }, {
            name: "SylexiadSansMedium.woff2",
            style: "normal",
            weight: "400"
        }, {
            name: "SylexiadSansSpacedMed-BoldItalic.woff2",
            style: "italic",
            weight: "700"
        }, {
            name: "SylexiadSansSpacedMed-Bold.woff2",
            style: "normal",
            weight: "700"
        }, {
            name: "SylexiadSansSpacedMed-Italic.woff2",
            style: "italic",
            weight: "400"
        }, {
            name: "SylexiadSansSpacedMed.woff2",
            style: "normal",
            weight: "400"
        }, {
            name: "SylexiadSansSpacedThin-BoldItalic.woff2",
            style: "italic",
            weight: "700"
        }, {
            name: "SylexiadSansSpacedThin-Bold.woff2",
            style: "normal",
            weight: "700"
        }, {
            name: "SylexiadSansSpacedThin-Italic.woff2",
            style: "italic",
            weight: "400"
        }, {
            name: "SylexiadSansSpacedThin.woff2",
            style: "normal",
            weight: "400"
        }, {
            name: "SylexiadSansThin-BoldItalic.woff2",
            style: "italic",
            weight: "700"
        }, {
            name: "SylexiadSansThin-Bold.woff2",
            style: "normal",
            weight: "700"
        }, {
            name: "SylexiadSansThin-Italic.woff2",
            style: "italic",
            weight: "400"
        }, {
            name: "SylexiadSansThin.woff2",
            style: "normal",
            weight: "400"
        } ]
    }, {
        name: "HelveticaNeue",
        size: "100%",
        folder: "HelveticaNeue",
        generic: "sans-serif",
        files: [ {
            name: "HelvNeue55_W1G.woff2",
            style: "normal",
            weight: "400"
        }, {
            name: "HelvNeue75_W1G.woff2",
            style: "normal",
            weight: "700"
        } ]
    } ];
    constructor() {
        if (fontFamilyServiceIsInstantiated) {
            throw new Error("FontFamilyService is already instantiated.");
        }
        fontFamilyServiceIsInstantiated = true;
    }
    setFontFamily=value => {
        stylesServiceInstance.removeStyle("font-family");
        if (value !== DEFAULT_VALUE) {
            let fontFaceStyle = [];
            this.fontDictionnary.forEach((font => {
                for (const file of font.files) {
                    fontFaceStyle.push(`\n\t\t\t\t\t\t@font-face {\n\t\t\t\t\t\t\tfont-family:"${font.name}";\n\t\t\t\t\t\t\tsrc: local("${font.name}"), url("${appPath}assets/fonts/${font.folder}/${file.name}");\n\t\t\t\t\t\t\tfont-style: ${file.style};\n\t\t\t\t\t\t\tfont-weight: ${file.weight};\n\t\t\t\t\t\t\tfont-display: swap;\n\t\t\t\t\t\t\tsize-adjust: ${font.size};\n\t\t\t\t\t\t}`);
                }
            }));
            fontFaceStyle.push(`\n\t\t\t\t* { font-family: ${value} !important; }\n\n\t\t\t\tbody {\n\t\t\t\t\tfont-synthesis: none;\n\t\t\t\t\tfont-variant-ligatures: normal;\n\t\t\t\t\ttext-rendering: optimizeLegibility;\n\t\t\t\t}`);
            stylesServiceInstance.setStyle("font-family", fontFaceStyle.join(""));
        }
    };
    getFontInfo=fontName => this.fontDictionnary.find((font => font.name === fontName));
    getFontList=() => {
        let fontList = this.fontDictionnary.map((font => font.name));
        fontList.unshift(DEFAULT_VALUE);
        return fontList;
    };
}

"use strict";

let linkStyleServiceIsInstantiated;

class LinkStyleService {
    constructor() {
        if (linkStyleServiceIsInstantiated) {
            throw new Error("LinkStyleService is already instantiated.");
        }
        linkStyleServiceIsInstantiated = true;
    }
    setLinkStyle=value => {
        if (value === DEFAULT_VALUE) {
            stylesServiceInstance.removeStyle("link");
        } else if (value) {
            const [linkColor, linkPointedColor, linkVisitedColor] = value.split("_");
            const styleColorLink = linkColor !== DEFAULT_VALUE ? `a:link { color: ${linkColor} !important; }` : "";
            const styleColorActiveLink = linkPointedColor !== DEFAULT_VALUE ? `a:active, a:hover, a:focus { color: ${linkPointedColor} !important; }` : "";
            const styleColorVisitedLink = linkVisitedColor !== DEFAULT_VALUE ? `a:visited { color: ${linkVisitedColor} !important; }` : "";
            let styleLink = `${styleColorLink} ${styleColorVisitedLink} ${styleColorActiveLink}`;
            stylesServiceInstance.setStyle("link", styleLink);
        }
    };
}

"use strict";

let magnifierServiceIsInstantiated;

class MagnifierService {
    zoom;
    handler;
    magnifierWidth=300;
    magnifierHeight=300;
    magnifierTransition=300;
    ofs_x;
    ofs_y;
    pos_x;
    pos_y;
    magnifier;
    magnifierContent;
    magnifierBody;
    observerObj;
    syncTimeout;
    magnifierClickTimer;
    styleMagnifier=`\n\t\t#${PREFIX}magnifier {\n\t\t\tbackground-color: white;\n\t\t\tborder: 1px solid black;\n\t\t\tborder-radius: 0.5em;\n\t\t\twidth: ${this.magnifierWidth}px;\n\t\t\theight: ${this.magnifierHeight}px;\n\t\t\tposition: fixed;\n\t\t\toverflow: hidden;\n\t\t\tpointer-events: none;\n\t\t\ttransition: box-shadow ease ${this.magnifierTransition}ms;\n\t\t\tz-index: calc(infinity);\n\t\t}\n\n\t\t#${PREFIX}magnifier-content {\n\t\t\tdisplay: block;\n\t\t\tmargin-left: 0;\n\t\t\tmargin-top: 0;\n\t\t\tpadding-top: 0;\n\t\t\tposition: absolute;\n\t\t\ttop: 0;\n\t\t\tleft: 0;\n\t\t\toverflow: visible;\n\t\t\ttransform-origin: left top;\n\t\t\tuser-select: none;\n\t\t}\n\n\t\t#${PREFIX}magnifier-glass {\n\t\t\tbackground-color: white;\n\t\t\topacity: 0 !important;\n\t\t\twidth: 100%;\n\t\t\theight: 100%;\n\t\t\tposition: absolute;\n\t\t\ttop: 0;\n\t\t\tleft: 0;\n\t\t\tcursor: move;\n\t\t}\n\t`;
    constructor() {
        if (magnifierServiceIsInstantiated) {
            throw new Error("MagnifierService is already instantiated.");
        }
        magnifierServiceIsInstantiated = true;
        this.handler = this.createHandler();
    }
    setMagnifier=value => {
        if (value === DEFAULT_VALUE) {
            stylesServiceInstance.removeStyle("magnifier");
            document.querySelector(`#${PREFIX}magnifier`)?.remove();
            this.unBindDOMObserver();
        } else {
            stylesServiceInstance.setStyle("magnifier", this.styleMagnifier);
            this.zoom = parseInt(value.replace(/\D/g, ""), 10);
            this.initMagnifier();
        }
    };
    initMagnifier=() => {
        if (!document.querySelector(`#${PREFIX}magnifier`)) {
            this.setMagnifierElements();
        }
        this.magnifier = document.querySelector(`#${PREFIX}magnifier`);
        this.magnifierContent = document.querySelector(`#${PREFIX}magnifier-content`);
        window.addEventListener("resize", this.handler, false);
        window.addEventListener("scroll", this.handler, true);
        window.addEventListener("scrollend", this.handler, true);
        window.addEventListener("pointerdown", this.handler);
        window.addEventListener("pointerup", this.handler);
        this.magnifierContent.style.transform = `scale(${this.zoom})`;
        this.makeDraggable();
        this.setPosition(this.magnifier, 250, 250);
        this.syncContent();
        this.bindDOMObserver();
    };
    setMagnifierElements=() => {
        let fragment = document.createDocumentFragment();
        const magnifier = document.createElement("div");
        const magnifierContent = document.createElement("div");
        const magnifierGlass = document.createElement("div");
        magnifier.setAttribute("id", `${PREFIX}magnifier`);
        magnifierContent.setAttribute("id", `${PREFIX}magnifier-content`);
        magnifierGlass.setAttribute("id", `${PREFIX}magnifier-glass`);
        magnifier.appendChild(magnifierContent);
        magnifier.appendChild(magnifierGlass);
        fragment.appendChild(magnifier);
        document.body.insertBefore(fragment, document.querySelector(APP_NAME));
    };
    setPosition=(element, left, top) => {
        element.style.left = `${left}px`;
        element.style.top = `${top}px`;
    };
    syncContent=() => {
        this.prepareContent();
        this.syncViewport();
        this.syncScrollBars();
    };
    prepareContent=() => {
        this.magnifierContent.innerHTML = "";
        const bodyOriginal = document.body;
        const bodyCopy = bodyOriginal.cloneNode(true);
        const color = bodyOriginal.style.backgroundColor;
        if (color) {
            this.magnifier.style.backgroundColor = color;
        }
        bodyCopy.style.cursor = "auto";
        bodyCopy.style.paddingTop = "0px";
        bodyCopy.style.position = "relative";
        bodyCopy.setAttribute("unselectable", "on");
        const canvasOriginal = bodyOriginal.querySelectorAll("canvas");
        const canvasCopy = bodyCopy.querySelectorAll("canvas");
        if (canvasOriginal.length > 0 && canvasOriginal.length === canvasCopy.length) {
            for (let i = 0; i < canvasOriginal.length; i++) {
                let ctx = canvasCopy[i].getContext("2d");
                try {
                    ctx?.drawImage(canvasOriginal[i], 0, 0);
                } catch (error) {
                    console.error(error);
                }
            }
        }
        this.removeSelectors(bodyCopy, "script");
        this.removeSelectors(bodyCopy, "audio");
        this.removeSelectors(bodyCopy, "video");
        this.removeSelectors(bodyCopy, APP_NAME);
        this.removeSelectors(bodyCopy, `#${PREFIX}magnifier`);
        this.magnifierContent.appendChild(bodyCopy);
        this.magnifierContent.style.width = `${document.body.clientWidth}px`;
        this.magnifierContent.style.height = `${document.body.clientHeight}px`;
        this.magnifierBody = this.magnifierContent.querySelector("body");
        this.magnifier?.classList.add(`${PREFIX}magnifier-ignore-class`);
        this.magnifierContent?.classList.add(`${PREFIX}magnifier-ignore-class`);
        this.magnifierBody?.classList.add(`${PREFIX}magnifier-ignore-class`);
        const bodyCopyElements = this.magnifierBody.querySelectorAll("*");
        bodyCopyElements.forEach((element => {
            element.classList.add(`${PREFIX}magnifier-ignore-class`);
        }));
    };
    syncViewport=() => {
        const x1 = this.magnifier?.offsetLeft;
        const y1 = this.magnifier?.offsetTop;
        const x2 = document.body.scrollLeft;
        const y2 = document.body.scrollTop;
        const left = -x1 * this.zoom - x2 * this.zoom - (this.zoom - 1) * (this.magnifierWidth / 2);
        const top = -y1 * this.zoom - y2 * this.zoom - (this.zoom - 1) * (this.magnifierHeight / 2);
        this.setPosition(this.magnifierContent, left, top);
    };
    syncScrollBars=() => {
        if (this.magnifierBody !== null) {
            const x2 = window.scrollX || document.documentElement.scrollLeft;
            const y2 = window.scrollY || document.documentElement.scrollTop;
            this.setPosition(this.magnifierBody, -x2, -y2);
        }
    };
    stopSyncScrollBars=() => {
        if (this.magnifierBody !== null) {
            this.magnifierBody = null;
        }
        if (this.magnifier !== null) {
            this.magnifier = null;
        }
    };
    removeSelectors=(container, selector) => {
        const elements = container.querySelectorAll(selector);
        if (elements.length > 0) {
            for (let i = 0; i < elements.length; i++) {
                elements[i].parentNode?.removeChild(elements[i]);
            }
        }
    };
    syncContentQueued=() => {
        window.clearTimeout(this.syncTimeout);
        this.syncTimeout = window.setTimeout(this.syncContent.bind(this), 100);
    };
    domChanged=() => {
        this.syncContentQueued();
    };
    unBindDOMObserver=() => {
        if (this.observerObj) {
            this.observerObj.disconnect();
            this.observerObj = null;
        }
    };
    bindDOMObserver=() => {
        this.observerObj = new MutationObserver((mutations => {
            for (let i = 0; i < mutations.length; i++) {
                this.magnifier = document.querySelector(`#${PREFIX}magnifier`);
                if (!mutations[i].target?.parentElement?.classList?.contains(`${PREFIX}magnifier-ignore-class`) && !mutations[i].target?.firstChild?.parentElement?.classList?.contains(`${PREFIX}magnifier-ignore-class`)) {
                    this.domChanged();
                }
            }
        }));
        this.observerObj.observe(document, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: [ "class", "width", "height", "style" ],
            attributeOldValue: true,
            characterDataOldValue: true
        });
    };
    makeDraggable=() => {
        this.magnifier.style.cursor = "move";
        this.magnifier.addEventListener("pointermove", this.handler);
    };
    downHandler=event => {
        this.magnifier = document.querySelector(`#${PREFIX}magnifier`);
        const pageX = event.pageX || event.touches && event.touches[0].pageX;
        const pageY = event.pageY || event.touches && event.touches[0].pageY;
        this.ofs_x = this.magnifier?.getBoundingClientRect().left - this.magnifier?.offsetLeft;
        this.ofs_y = this.magnifier?.getBoundingClientRect().top - this.magnifier?.offsetTop;
        this.pos_x = pageX - (this.magnifier?.getBoundingClientRect().left + window.scrollX || document.documentElement.scrollLeft);
        this.pos_y = pageY - (this.magnifier?.getBoundingClientRect().top + window.scrollY || document.documentElement.scrollTop);
    };
    moveHandler=event => {
        if (this.magnifier !== null) {
            const pageX = event.pageX || event.touches && event.touches[0].pageX;
            const pageY = event.pageY || event.touches && event.touches[0].pageY;
            const left = pageX - this.pos_x - this.ofs_x - (window.scrollX || document.documentElement.scrollLeft);
            const top = pageY - this.pos_y - this.ofs_y - (window.scrollY || document.documentElement.scrollTop);
            this.setPosition(this.magnifier, left, top);
            this.syncViewport();
        }
    };
    upHandler=() => {
        if (this.magnifier !== null) {
            this.magnifier = null;
        }
    };
    resizeWindow=() => {
        let timer;
        if (timer) {
            clearTimeout(timer);
        }
        timer = setTimeout((() => {
            this.stopSyncScrollBars();
            return;
        }), 100);
        this.syncContent();
    };
    pointerIsInMagnifier=event => {
        const {clientX: clientX, clientY: clientY} = event;
        const {offsetLeft: offsetLeft, offsetTop: offsetTop} = this.magnifier;
        return clientX > offsetLeft && clientX < offsetLeft + this.magnifierWidth && clientY > offsetTop && clientY < offsetTop + this.magnifierHeight;
    };
    setMovingStyle=() => {
        this.magnifier.style.pointerEvents = "auto";
        this.magnifier.style.boxShadow = "0 0 20px 10px rgba(0,0,0, 0.25)";
    };
    setStaticStyle=() => {
        this.magnifier.style.pointerEvents = null;
        this.magnifier.style.boxShadow = null;
    };
    createHandler=() => event => {
        switch (event.type) {
          case "resize":
            this.magnifierBody = this.magnifierContent.querySelector("body");
            this.resizeWindow();
            break;

          case "scroll":
            this.magnifierBody = this.magnifierContent.querySelector("body");
            this.syncScrollBars();
            break;

          case "scrollend":
            this.stopSyncScrollBars();
            break;

          case "pointerdown":
            this.downHandler(event);
            this.magnifierClickTimer = setTimeout((() => {
                if (this.magnifier && this.pointerIsInMagnifier(event)) {
                    document.body.style.userSelect = "none";
                    this.setMovingStyle();
                }
            }), this.magnifierTransition);
            break;

          case "pointermove":
            this.moveHandler(event);
            break;

          case "pointerup":
            document.body.style.userSelect = null;
            if (this.magnifier) {
                this.setStaticStyle();
                clearTimeout(this.magnifierClickTimer);
            }
            this.upHandler();
            break;
        }
    };
}

"use strict";

let marginAlignServiceIsInstantiated;

class MarginAlignService {
    alignLeftStyle=`\n\t\tp {\n\t\t\ttext-align: left !important;\n\t\t}\n\t`;
    marginStyle=`\n\t\tp, h1, h2, h3, h4, h5, h6 {\n\t\t\tposition: relative;\n\t\t\ttext-align: left !important;\n\t\t\tmargin-left: 1lh !important;\n\t\t}\n\n\t\tp *, h1 *, h2 *, h3 *, h4 *, h5 *, h6 * {\n\t\t\tmargin-left: 0 !important;\n\t\t}\n\t`;
    marginLeftStyle=`\n\t\t${this.marginStyle}\n\n\t\tp:before, h1:before, h2:before, h3:before, h4:before, h5:before, h6:before {\n\t\t\tcontent: "";\n\t\t\tbackground: currentColor;\n\t\t\tborder-radius: 10px;\n\t\t\twidth: 12px;\n\t\t\theight: 100%;\n\t\t\tposition: absolute;\n\t\t\tleft: -24px;\n\t\t}\n\t`;
    marginListStyle=`\n\t\t${this.marginStyle}\n\n\t\tul, ol {\n\t\t\tlist-style-position: initial !important;\n\t\t\tlist-style-image: none !important;\n\t\t\tlist-style-type: decimal !important;\n\t\t}\n\n\t\tp:before, h1:before, h2:before, h3:before, h4:before, h5:before, h6:before {\n\t\t\tcontent: "";\n\t\t\tbackground: radial-gradient(ellipse at center, currentColor 10%, currentColor 30%, transparent 30%);\n\t\t\tbackground-repeat: repeat-y;\n\t\t\tbackground-position-x: right;\n\t\t\tbackground-size: 1lh 1lh;\n\t\t\twidth: 1lh;\n\t\t\theight: 100%;\n\t\t\tposition: absolute;\n\t\t\tleft: -1lh;\n\t\t}\n\t`;
    constructor() {
        if (marginAlignServiceIsInstantiated) {
            throw new Error("MarginAlignService is already instantiated.");
        }
        marginAlignServiceIsInstantiated = true;
    }
    setMargin=value => {
        stylesServiceInstance.removeStyle("align-left");
        stylesServiceInstance.removeStyle("margin-left");
        stylesServiceInstance.removeStyle("margin-list");
        switch (value) {
          case "alignLeft":
            {
                stylesServiceInstance.setStyle("align-left", this.alignLeftStyle);
                break;
            }

          case "marginLeft":
            {
                stylesServiceInstance.setStyle("margin-left", this.marginLeftStyle);
                break;
            }

          case "marginList":
            {
                stylesServiceInstance.setStyle("margin-list", this.marginListStyle);
                break;
            }
        }
    };
}

"use strict";

let navigationAutoServiceIsInstantiated;

class NavigationAutoService {
    currentFocusElt;
    currentIndex;
    handler;
    timer=null;
    constructor() {
        if (navigationAutoServiceIsInstantiated) {
            throw new Error("NavigationAutoService is already instantiated.");
        }
        navigationAutoServiceIsInstantiated = true;
        this.handler = this.createHandler();
    }
    setNavigationAuto=value => {
        window.removeEventListener("focus", this.handler);
        this.clearIntervalFocus();
        if (value !== DEFAULT_VALUE) {
            window.addEventListener("focus", this.handler, true);
            let delay = parseInt(value.split("_")[1]?.replace(/\D/g, ""), 10) * 1e3;
            this.setIntervalFocus(delay);
        }
    };
    focusElement=() => {
        const focusableElements = domServiceInstance.getFocusableElements();
        let newIndex = 0;
        if (this.currentFocusElt) {
            const currentIndex = focusableElements.indexOf(this.currentFocusElt);
            newIndex = (currentIndex + 1) % focusableElements.length;
        }
        const newFocusElt = focusableElements[newIndex];
        newFocusElt?.focus();
        this.currentFocusElt = newFocusElt;
    };
    setIntervalFocus=delay => {
        this.timer = setInterval((() => {
            this.focusElement();
        }), delay);
    };
    clearIntervalFocus=() => {
        if (this.timer !== null) {
            clearInterval(this.timer);
            this.timer = null;
        }
    };
    createHandler() {
        return event => {
            if (event.currentTarget) {
                this.currentFocusElt = event.currentTarget;
            }
        };
    }
}

"use strict";

let navigationButtonsServiceIsInstantiated = false;

class NavigationButtonsService {
    currentFocusElt;
    handlerNavigationButtons;
    navigationButtonSet=DEFAULT_VALUE;
    delay=0;
    hoverTimeoutIds={};
    constructor() {
        if (navigationButtonsServiceIsInstantiated) {
            throw new Error("NavigationButtonsService is already instantiated.");
        }
        navigationButtonsServiceIsInstantiated = true;
        this.handlerNavigationButtons = this.createHandlerNavigationButtons();
    }
    navigationButtonsList=[ "escape", "start", "previous", "next", "click" ];
    fullButtonsList=[ "escape", "start", "content", "previous", "next", "click" ];
    currentList=this.navigationButtonsList;
    setNavigationButtons=value => {
        this.navigationButtonSet = value.split("_")[0];
        this.delay = this.getDelay(value.split("_")[1]);
        this.resetNavigationButtons();
        switch (this.navigationButtonSet) {
          case "scrollSet":
            this.currentList = [];
            if (this.delay <= 0) {
                scrollTypeServiceInstance.setScrollType("scrollOnClick");
            } else {
                scrollTypeServiceInstance.setScrollType("scrollOnMouseover", this.delay);
            }
            break;

          case "navigationSet":
            this.currentList = this.navigationButtonsList;
            this.getFocusedElement();
            this.addNavigationButtons();
            break;

          case "fullSet":
            this.currentList = this.fullButtonsList;
            this.getFocusedElement();
            this.addNavigationButtons();
            if (this.delay <= 0) {
                scrollTypeServiceInstance.setScrollType("scrollOnClick");
            } else {
                scrollTypeServiceInstance.setScrollType("scrollOnMouseover", this.delay);
            }
            break;

          default:
            break;
        }
    };
    resetNavigationButtons=() => {
        scrollTypeServiceInstance.setScrollType(DEFAULT_VALUE);
        this.currentList.forEach((navigationButton => {
            domServiceInstance.removeButtonsInDom(navigationButton);
            if (this.hoverTimeoutIds[navigationButton]) {
                clearTimeout(this.hoverTimeoutIds[navigationButton]);
                this.hoverTimeoutIds[navigationButton] = null;
            }
        }));
        document.removeEventListener("click", this.handlerNavigationButtons);
        document.removeEventListener("focusout", this.handlerNavigationButtons);
    };
    addNavigationButtons=() => {
        this.currentList.forEach((navigationButton => {
            domServiceInstance.addButtonsInDom(navigationButton);
            let btnNav = document.querySelector(`#${CONTAINER_BUTTONS_ID}__${navigationButton}`);
            if (btnNav) {
                btnNav.addEventListener("mousedown", (event => {
                    event.preventDefault();
                    event.stopPropagation();
                    this.simulateKeyEvent(navigationButton);
                }));
                if (this.delay > 0) {
                    btnNav.addEventListener("mouseenter", (() => {
                        if (this.hoverTimeoutIds[navigationButton]) {
                            clearTimeout(this.hoverTimeoutIds[navigationButton]);
                        }
                        this.hoverTimeoutIds[navigationButton] = window.setTimeout((() => {
                            this.simulateKeyEvent(navigationButton);
                            this.hoverTimeoutIds[navigationButton] = null;
                        }), this.delay);
                    }));
                    btnNav.addEventListener("mouseleave", (() => {
                        if (this.hoverTimeoutIds[navigationButton]) {
                            clearTimeout(this.hoverTimeoutIds[navigationButton]);
                            this.hoverTimeoutIds[navigationButton] = null;
                        }
                    }));
                }
            }
        }));
    };
    simulateKeyEvent=name => {
        switch (name) {
          case "next":
            this.focusElement("next");
            break;

          case "previous":
            this.focusElement("previous");
            break;

          case "click":
            this.currentFocusElt?.click();
            break;

          case "escape":
            this.simulateKeydownEscape();
            break;

          case "start":
            restartTopLeftServiceInstance.setRestartTopLeft();
            break;

          case "content":
            skipToContentServiceInstance.setSkipToContent();
            break;

          default:
            break;
        }
    };
    focusElement=direction => {
        const focusableElements = domServiceInstance.getFocusableElements();
        let newIndex = 0;
        if (this.currentFocusElt) {
            const currentIndex = focusableElements.indexOf(this.currentFocusElt);
            newIndex = direction === "next" ? currentIndex + 1 : currentIndex - 1;
            newIndex = newIndex > focusableElements.length - 1 ? 0 : newIndex < 0 ? focusableElements.length - 1 : newIndex;
        }
        const newFocusElt = focusableElements[newIndex];
        newFocusElt?.focus();
        this.currentFocusElt = newFocusElt;
    };
    getFocusedElement=() => {
        document.addEventListener("focus", this.handlerNavigationButtons);
    };
    simulateKeydownEscape=() => {
        var event = new KeyboardEvent("keydown", {
            key: "Escape",
            keyCode: 27,
            code: "Escape",
            which: 27,
            bubbles: true,
            cancelable: true
        });
        document.dispatchEvent(event);
    };
    createHandlerNavigationButtons=() => event => {
        if (event.type === "focusout") {
            this.currentFocusElt = event.currentTarget;
        }
    };
    getDelay=delay => {
        if (delay !== "clicAction") {
            return parseInt(delay?.replace(/\D/g, ""), 10) * 1e3;
        }
        return 0;
    };
}

"use strict";

let readAloudServiceIsInstantiated;

class ReadAloudService extends BodySelectorService {
    handler;
    tooltipReadAloud;
    readAloudTooltipId=`${PREFIX}read-aloud-tooltip`;
    readAloudSpan=`${PREFIX}read-aloud-span`;
    regexWord=/\S+\s*[.,!?]*/g;
    regexSentence=/[^\.!\?]+[\.!\?]+["']?|.+$/g;
    classReadAloud=`\n\t\t#${this.readAloudTooltipId} {\n\t\t\tposition: fixed;\n\t\t\tbackground-color: rgba(0, 0, 0, 0.7);\n\t\t\tcolor: white;\n\t\t\tborder: 1px solid currentColor;\n\t\t\twidth: fit-content;\n\t\t\tpadding: 1em;\n\t\t\tpointer-events: none;\n\t\t\tz-index: calc(infinity);\n\t\t\ttransform: translate(75px, 50%);\n\t\t}\n\n\t\th1, h2, h3, h4, h5, h6,\n\t\tp, ul, ol, dl, blockquote,\n\t\tpre, td, th,\n\t\tinput, textarea, legend {\n\t\t\tcursor: url('data:image/svg+xml;utf8,<svg width="24" height="24" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><path fill="black" d="M114.821 60.554c0 33.882-26.402 56.278-56.846 56.278-6.216 0-21.82-2.872-25.265-5.743C26.394 117.406 9.168 122 9.168 122c-.374-.298.176-1.564 1.067-3.613 1.913-4.401 5.396-12.415 4.675-22.229C6.87 85.822 4 74.911 4 60.554 4 30.108 28.105 6 58.55 6c32.73 0 56.271 24.693 56.271 54.554Zm-28.55 4.38a3.532 3.532 0 1 1 0-7.064 3.532 3.532 0 0 1 0 7.063Zm-27.075 0a3.532 3.532 0 1 1 0-7.064 3.532 3.532 0 0 1 0 7.063Zm-30.607-3.532a3.532 3.532 0 1 0 7.063 0 3.532 3.532 0 0 0-7.063 0Z" stroke="white" stroke-width="6"/></svg>') 24 24, text !important;\n\t\t}\n\t`;
    constructor() {
        super();
        if (readAloudServiceIsInstantiated) {
            throw new Error("ReadAloudService is already instantiated.");
        }
        readAloudServiceIsInstantiated = true;
        this.handler = this.createHandler();
    }
    setReadAloud=value => {
        if (speechSynthesis.speaking) speechSynthesis.cancel();
        this.resetBody();
        if (value === DEFAULT_VALUE) {
            this.resetReadAloud();
        } else {
            switch (value) {
              case "word":
                this.setBodyToSpeech(this.regexWord);
                break;

              case "sentence":
                this.setBodyToSpeech(this.regexSentence);
                break;

              case "all":
                document.addEventListener("focusin", this.handler);
                break;

              default:
                break;
            }
            this.setTooltip();
            document.addEventListener("pointerdown", this.handler);
            document.addEventListener("keydown", this.handler);
            document.addEventListener("contextmenu", this.handler);
        }
    };
    setBodyToSpeech=regex => {
        const bodyChildren = this.getBodyElements();
        bodyChildren.forEach((child => {
            const textNodes = this.getTextNodes(child);
            textNodes.forEach((node => {
                const text = node.nodeValue;
                if (text && !this.isAlreadyEdited(node, this.readAloudSpan)) {
                    const parent = node.parentNode;
                    if (parent && !BODY_ELEMENTS_FILTER.split(",").includes(parent.nodeName.toLowerCase())) {
                        const fragment = this.createFragmentForText(text, regex);
                        parent.insertBefore(fragment, node);
                        parent.removeChild(node);
                    }
                }
            }));
        }));
    };
    createFragmentForText(text, regex) {
        const fragment = document.createDocumentFragment();
        const items = text.match(regex);
        if (items?.length > 0) {
            items?.forEach(((item, index) => {
                const span = document.createElement("span");
                span.classList.add(this.readAloudSpan);
                span.textContent = item;
                fragment.appendChild(span);
                if (index < items.length - 1) {
                    fragment.appendChild(document.createTextNode(" "));
                }
            }));
        }
        return fragment;
    }
    resetBody=() => {
        this.tooltipReadAloud?.remove();
        this.resetToDefaultBody([ this.readAloudSpan, TEXT_COLOR_SPAN_CLASS ]);
    };
    resetReadAloud=() => {
        stylesServiceInstance.removeStyle("read-aloud");
        document.removeEventListener("pointermove", this.handler);
        document.removeEventListener("pointerdown", this.handler);
        document.removeEventListener("keydown", this.handler);
        document.removeEventListener("contextmenu", this.handler);
        document.removeEventListener("focusin", this.handler);
    };
    setTooltip=() => {
        const fragment = document.createDocumentFragment();
        const tooltip = document.createElement("div");
        tooltip.setAttribute("id", this.readAloudTooltipId);
        tooltip.textContent = i18nServiceInstance.getMessage("readAloud_tooltip");
        fragment.appendChild(tooltip);
        document.body.insertBefore(fragment, document.body.firstChild);
        stylesServiceInstance.setStyle("read-aloud", this.classReadAloud);
        this.tooltipReadAloud = document.querySelector(`#${this.readAloudTooltipId}`);
        document.addEventListener("pointermove", this.handler);
    };
    getInnerText=element => element.classList.contains(`${PREFIX}colored-text`) ? element.parentElement.innerText : element.innerText;
    createHandler=() => event => {
        switch (event.type) {
          case "pointermove":
            this.tooltipReadAloud.style.left = `${event.pageX - (window.scrollX || document.documentElement.scrollLeft)}px`;
            this.tooltipReadAloud.style.top = `${event.pageY - (window.scrollY || document.documentElement.scrollTop)}px`;
            break;

          case "pointerdown":
            if (speechSynthesis.speaking) speechSynthesis.cancel();
            speechSynthesis.speak(new SpeechSynthesisUtterance(this.getInnerText(event.target)));
            break;

          case "keydown":
            if (event.key === "Escape" || event.key === "Esc") {
                if (speechSynthesis.speaking) speechSynthesis.cancel();
            }
            break;

          case "contextmenu":
            if (speechSynthesis.speaking) speechSynthesis.cancel();
            break;

          case "focusin":
            if (speechSynthesis.speaking) speechSynthesis.cancel();
            speechSynthesis.speak(new SpeechSynthesisUtterance(document.activeElement.innerText));
            break;
        }
    };
}

"use strict";

let readingGuideServiceIsInstantiated;

class ReadingGuideService {
    guideType="";
    sizeGuide=40;
    handler;
    horizontalGuideID=`${PREFIX}horizontal-guide-elt`;
    maskTopEltID=`${PREFIX}mask-guide__top-elt`;
    maskBottomEltID=`${PREFIX}mask-guide__bottom-elt`;
    closeTextID=`${PREFIX}mask-guide__close-text`;
    classRuleGuide=`\n\t\t#${this.horizontalGuideID} {\n\t\t\tborder-top: 4px solid black;\n\t\t\tborder-bottom: 4px solid white;\n\t\t\tbackground: black;\n\t\t\theight: 1px;\n\t\t\twidth: 100%;\n\t\t\tposition: fixed;\n\t\t\tleft: 0;\n\t\t\tz-index: calc(infinity);\n\t\t}\n\t`;
    classMaskGuide=`\n\t\t#${this.maskTopEltID},\n\t\t#${this.maskBottomEltID} {\n\t\t\tbackground: rgba(0, 0, 0, 0.5) !important;\n\t\t\tposition: fixed;\n\t\t\tleft: 0;\n\t\t\tright: 0;\n\t\t\tz-index: calc(infinity);\n\t\t}\n\t\t#${this.maskTopEltID} {\n\t\t\ttop: 0;\n\t\t}\n\t\t#${this.maskBottomEltID} {\n\t\t\tbottom: 0;\n\t\t}\n\n\t\t#${this.closeTextID} {\n\t\t\tbackground: rgba(255, 255, 255, 0.4) !important;\n\t\t\tpadding: 0.25em 1em;\n\t\t\tposition: fixed;\n\t\t\tleft: 0;\n\t\t\tline-height: 2em;\n\t\t\ttransform: translate(0, -100%);\n\t\t\tz-index: calc(infinity);\n\t\t}\n\t`;
    classAlternatingLinesGuide=`\n\t${PAGE_P_MARKUP_SELECTOR} {\n\t\tbackground: repeating-linear-gradient(\n\t\t\tto bottom,\n\t\t\trgba(255, 255, 255, 0.4) 0 1lh,\n\t\t\trgba(0, 0, 0, 0.2) 1lh 2lh\n\t\t)\n\t}\n\t`;
    constructor() {
        if (readingGuideServiceIsInstantiated) {
            throw new Error("ReadingGuideService is already instantiated.");
        }
        readingGuideServiceIsInstantiated = true;
        this.handler = this.createHandler();
    }
    setReadingMaskGuide=value => {
        switch (value) {
          case "ruleGuide":
            this.resetGuide();
            this.guideType = "rule";
            this.setGuide();
            break;

          case "maskGuide":
            this.resetGuide();
            this.guideType = "mask";
            this.setGuide();
            break;

          case "alternatingLines":
            this.resetGuide();
            this.guideType = "alternatingLines";
            this.setGuide();
            break;

          default:
            this.resetGuide();
        }
    };
    setGuide=() => {
        let styleGuide = "";
        if (this.guideType === "rule") {
            styleGuide = this.classRuleGuide;
        } else if (this.guideType === "mask") {
            styleGuide = this.classMaskGuide;
        } else if (this.guideType === "alternatingLines") {
            this.setPagePMarkupElementsFlag();
            styleGuide = this.classAlternatingLinesGuide;
        }
        stylesServiceInstance.setStyle("reading-guide", styleGuide);
        if (this.guideType === "rule") {
            const readingElt = document.createElement("div");
            readingElt.setAttribute("id", `${this.horizontalGuideID}`);
            document.body.insertBefore(readingElt, document.querySelector(APP_NAME));
        } else if (this.guideType === "mask") {
            const maskTopElt = document.createElement("div");
            const maskBottomElt = document.createElement("div");
            maskTopElt.setAttribute("id", `${this.maskTopEltID}`);
            maskBottomElt.setAttribute("id", `${this.maskBottomEltID}`);
            document.body.insertBefore(maskTopElt, document.querySelector(APP_NAME));
            document.body.insertBefore(maskBottomElt, document.querySelector(APP_NAME));
        }
        document.addEventListener("mousemove", this.handler);
    };
    resetGuide=() => {
        this.guideType = "";
        stylesServiceInstance.removeStyle("reading-guide");
        document.querySelector(`#${this.horizontalGuideID}`)?.remove();
        document.querySelector(`#${this.maskTopEltID}`)?.remove();
        document.querySelector(`#${this.maskBottomEltID}`)?.remove();
        document.querySelector(`#${this.closeTextID}`)?.remove();
        document.removeEventListener("mousemove", this.handler);
        this.removePagePMarkupElementsFlag();
    };
    setPagePMarkupElementsFlag=() => {
        const elts = document.querySelectorAll(PAGE_P_MARKUP_SELECTOR);
        elts.forEach((elt => {
            if (!elt.classList.contains(TEXT_ALTERNATE_LINES)) {
                elt.classList.add(TEXT_ALTERNATE_LINES);
            }
        }));
    };
    removePagePMarkupElementsFlag=() => {
        const elts = document.querySelectorAll(PAGE_P_MARKUP_SELECTOR);
        elts.forEach((elt => {
            if (elt.classList.contains(TEXT_ALTERNATE_LINES)) {
                elt.classList.remove(TEXT_ALTERNATE_LINES);
            }
        }));
    };
    createHandler=() => event => {
        switch (event.type) {
          case "mousemove":
            if (this.guideType === "rule") {
                document.querySelector(`#${PREFIX}horizontal-guide-elt`).style.top = `${event.y + 2}px`;
            } else if (this.guideType === "mask") {
                document.querySelector(`#${this.maskTopEltID}`).style.height = `${event.y - this.sizeGuide}px`;
                document.querySelector(`#${this.maskBottomEltID}`).style.height = `${window.innerHeight - event.y - this.sizeGuide}px`;
                document.querySelector(`#${this.closeTextID}`).style.top = `${event.y - this.sizeGuide}px`;
            }
            event.stopPropagation();
            break;
        }
    };
}

"use strict";

let readingPageServiceIsInstantiated;

class ReadingPageService {
    readingPageDictionary=[ {
        name: DEFAULT_VALUE,
        fontSize: DEFAULT_VALUE,
        backgroundColor: DEFAULT_VALUE,
        textColor: DEFAULT_VALUE
    }, {
        name: "onlyContent110IvoryBlack",
        fontSize: "110%",
        backgroundColor: "ivory",
        textColor: "black"
    } ];
    originalContent=null;
    readingPageContainer=null;
    constructor() {
        if (readingPageServiceIsInstantiated) {
            throw new Error("ReadingPageService is already instantiated.");
        }
        readingPageServiceIsInstantiated = true;
    }
    setReadingPage=value => {
        this.restoreOriginalContent();
        stylesServiceInstance.removeStyle("reading-page");
        if (value === DEFAULT_VALUE) {
            return;
        }
        const readingPageConfig = this.readingPageDictionary.find((config => config.name === value));
        if (!readingPageConfig) {
            return;
        }
        this.extractAndDisplayContent(readingPageConfig);
    };
    extractAndDisplayContent=config => {
        try {
            if (!this.originalContent) {
                this.originalContent = document.body.cloneNode(true);
            }
            let documentClone;
            try {
                documentClone = document.cloneNode(true);
            } catch (error) {
                documentClone = document.implementation.createHTMLDocument(document.title);
                const htmlElement = document.documentElement.cloneNode(false);
                const headClone = document.head.cloneNode(true);
                const bodyClone = this.createSafeBodyClone();
                htmlElement.appendChild(headClone);
                htmlElement.appendChild(bodyClone);
                documentClone.replaceChild(htmlElement, documentClone.documentElement);
            }
            const reader = new Readability(documentClone);
            const article = reader.parse();
            if (!article) {
                console.warn("[ReadingPage]: Unable to extract the page content");
                return;
            }
            this.createReadingPageContainer(article, config);
        } catch (error) {
            console.error("[ReadingPage]: Error while extracting content:", error);
        }
    };
    createReadingPageContainer=(article, config) => {
        const bodyChildren = Array.from(document.body.children);
        bodyChildren.forEach((child => {
            if (!child.tagName.toLowerCase().includes("app-") && !child.id.includes("cplus-")) {
                child.style.display = "none";
            }
        }));
        this.readingPageContainer = document.createElement("main");
        this.readingPageContainer.id = `${PREFIX}reading-page-container`;
        this.readingPageContainer.innerHTML = `\n\t\t\t\t<h1>${article.title || ""}</h1>\n\t\t\t\t<div class="${PREFIX}reading-page-article">${article.content || ""}</div>\n\t\t`;
        document.body.appendChild(this.readingPageContainer);
        this.applyReadingPageStyles(config);
    };
    applyReadingPageStyles=config => {
        const styles = `\n\t\t\t#${PREFIX}reading-page-container {\n\t\t\t\tposition: fixed;\n\t\t\t\tinset: 0;\n\t\t\t\tbackground-color: ${config.backgroundColor} !important;\n\t\t\t\tcolor: ${config.textColor} !important;\n\t\t\t\tfont-size: ${config.fontSize} !important;\n\t\t\t\toverflow-y: auto;\n\t\t\t\tpadding: 2rem;\n\t\t\t\tbox-sizing: border-box;\n\t\t\t\tpadding: 32px 532px;\n\t\t\t\tline-height: 1.6;\n\t\t\t}\n\n\t\t\t#${PREFIX}reading-page-container h1 {\n\t\t\t\tcolor: ${config.textColor} !important;\n\t\t\t\tfont-size: 2em !important;\n\t\t\t\tmargin-bottom: 1em !important;\n\t\t\t\tfont-weight: bold !important;\n\t\t\t}\n\n\t\t\t#${PREFIX}reading-page-container :is(h2, h3, h4, h5, h6) {\n\t\t\t\tcolor: ${config.textColor} !important;\n\t\t\t\tmargin: 1em 0 0.5em 0 !important;\n\t\t\t\tfont-weight: bold !important;\n\t\t\t}\n\n\t\t\t#${PREFIX}reading-page-container p {\n\t\t\t\tcolor: ${config.textColor} !important;\n\t\t\t\tmargin: 1em 0 !important;\n\t\t\t\tline-height: 1.6 !important;\n\t\t\t}\n\n\t\t\t#${PREFIX}reading-page-container a {\n\t\t\t\tcolor: ${config.textColor} !important;\n\t\t\t\ttext-decoration: underline !important;\n\t\t\t}\n\n\t\t\t#${PREFIX}reading-page-container is(ol,ul) {\n\t\t\t\tcolor: ${config.textColor} !important;\n\t\t\t\tmargin: 1em 0 !important;\n\t\t\t\tpadding-left: 2em !important;\n\t\t\t}\n\n\t\t\t#${PREFIX}reading-page-container li {\n\t\t\t\tcolor: ${config.textColor} !important;\n\t\t\t\tmargin: 0.5em 0 !important;\n\t\t\t}\n\n\t\t\t#${PREFIX}reading-page-container img {\n\t\t\t\tmax-width: 100% !important;\n\t\t\t\theight: auto !important;\n\t\t\t\tmargin: 1em 0 !important;\n\t\t\t}\n\n\t\t\t#${PREFIX}reading-page-container blockquote {\n\t\t\t\tcolor: ${config.textColor} !important;\n\t\t\t\tborder-left: 4px solid ${config.textColor} !important;\n\t\t\t\tpadding-left: 1em !important;\n\t\t\t\tmargin: 1em 0 !important;\n\t\t\t\tfont-style: italic !important;\n\t\t\t}\n\t\t`;
        stylesServiceInstance.setStyle("reading-page", styles);
    };
    createSafeBodyClone() {
        const bodyClone = document.createElement("body");
        Array.from(document.body.attributes).forEach((attr => {
            bodyClone.setAttribute(attr.name, attr.value);
        }));
        this.cloneChildrenSafely(document.body, bodyClone);
        return bodyClone;
    }
    cloneChildrenSafely(source, target) {
        Array.from(source.childNodes).forEach((child => {
            try {
                if (child.nodeType === Node.ELEMENT_NODE) {
                    const element = child;
                    if (element.tagName.includes("-") || element.tagName.toLowerCase().includes("app-")) {
                        return;
                    }
                }
                const clonedChild = child.cloneNode(false);
                target.appendChild(clonedChild);
                if (child.nodeType === Node.ELEMENT_NODE && child.hasChildNodes()) {
                    this.cloneChildrenSafely(child, clonedChild);
                }
            } catch (error) {
                console.debug("Élément ignoré lors du clonage:", child);
            }
        }));
    }
    restoreOriginalContent=() => {
        if (this.readingPageContainer) {
            this.readingPageContainer.remove();
            this.readingPageContainer = null;
        }
        const bodyChildren = Array.from(document.body.children);
        bodyChildren.forEach((child => {
            if (!child.tagName.toLowerCase().includes("app-") && !child.id.includes("cplus-")) {
                child.style.display = "";
            }
        }));
    };
}

"use strict";

let restartTopLeftServiceIsInstantiated;

class RestartTopLeftService {
    firstElement;
    constructor() {
        if (restartTopLeftServiceIsInstantiated) {
            throw new Error("RestartTopLeftService is already instantiated.");
        }
        restartTopLeftServiceIsInstantiated = true;
    }
    setRestartTopLeft=() => {
        this.firstElement?.remove();
        this.addAndFocusFirstElement();
    };
    addAndFocusFirstElement=() => {
        this.firstElement = document.createElement("a");
        document.body.insertBefore(this.firstElement, document.querySelector(APP_NAME));
        this.firstElement.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    };
}

"use strict";

let scrollAspectServiceIsInstantiated;

class ScrollAspectService {
    scrollColor="";
    scrollColorHover="";
    scrollBorderColor="";
    scrollWidth="";
    scrollColorValues=[ {
        color: "white",
        hover: "lightgrey",
        border: "black"
    }, {
        color: "blue",
        hover: "darkblue",
        border: "blue"
    }, {
        color: "red",
        hover: "darkred",
        border: "red"
    }, {
        color: "yellow",
        hover: "gold",
        border: "yellow"
    }, {
        color: "green",
        hover: "darkgreen",
        border: "green"
    }, {
        color: "black",
        hover: "darkgrey",
        border: "black"
    } ];
    constructor() {
        if (scrollAspectServiceIsInstantiated) {
            throw new Error("ScrollAspectService is already instantiated.");
        }
        scrollAspectServiceIsInstantiated = true;
    }
    setScrollAspect=value => {
        stylesServiceInstance.removeStyle("scroll-aspect");
        document.body.classList.remove(`${PREFIX}big-scroll`);
        if (value !== DEFAULT_VALUE) {
            document.body.classList.add(`${PREFIX}big-scroll`);
            switch (value?.split("_")[0]) {
              case "big":
                this.scrollWidth = SCROLL_SIZE_BIG;
                break;

              case "huge":
                this.scrollWidth = SCROLL_SIZE_HUGE;
                break;

              default:
                this.scrollWidth = "auto";
                break;
            }
            this.scrollColor = value?.split("_")[1] ? value?.split("_")[1] : "lightgrey";
            let colorHover = this.scrollColorValues.find((o => o.color === this.scrollColor))?.hover;
            let borderColor = this.scrollColorValues.find((o => o.color === this.scrollColor))?.border;
            this.scrollColorHover = colorHover ? colorHover : "grey";
            this.scrollBorderColor = borderColor ? borderColor : "grey";
            this.setScrollClass();
        }
    };
    setScrollClass=() => {
        let styleScroll = `\n\t\t\t\thtml {\n\t\t\t\t\toverflow: initial !important;\n\t\t\t\t}\n\n\t\t\t\t.d-none {\n\t\t\t\t\tdisplay: none;\n\t\t\t\t}\n\n\t\t\t\t/* WebKit (Chrome, Safari) */\n\t\t\t\t.${PREFIX}big-scroll::-webkit-scrollbar,\n\t\t\t\t.${PREFIX}big-scroll *::-webkit-scrollbar {\n\t\t\t\t\twidth: ${this.scrollWidth};\n\t\t\t\t}\n\t\t\t\t.${PREFIX}big-scroll::-webkit-scrollbar-thumb,\n\t\t\t\t.${PREFIX}big-scroll *::-webkit-scrollbar-thumb {\n\t\t\t\t\tbackground-color: ${this.scrollColor};\n\t\t\t\t\tborder: 1px solid ${this.scrollBorderColor};\n\t\t\t\t\tborder-radius: 10px;\n\t\t\t\t\twidth: ${this.scrollWidth};\n\t\t\t\t\tcursor: pointer;\n\t\t\t\t}\n\t\t\t\t.${PREFIX}big-scroll::-webkit-scrollbar-thumb:hover,\n\t\t\t\t.${PREFIX}big-scroll *::-webkit-scrollbar-thumb:hover {\n\t\t\t\t\tbackground-color: ${this.scrollColorHover};\n\t\t\t\t}\n\n\t\t\t\t/* Firefox */\n\t\t\t\t@-moz-document url-prefix() {\n\t\t\t\t\t.${PREFIX}big-scroll,\n\t\t\t\t\t.${PREFIX}big-scroll * {\n\t\t\t\t\t\tscrollbar-width: auto;\n\t\t\t\t\t\tscrollbar-color: ${this.scrollColor} transparent;\n\t\t\t\t\t}\n\t\t\t\t\t.${PREFIX}big-scroll:hover,\n\t\t\t\t\t.${PREFIX}big-scroll *:hover {\n\t\t\t\t\t\tscrollbar-color: ${this.scrollColorHover} transparent;\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t`;
        stylesServiceInstance.setStyle("scroll-aspect", styleScroll);
    };
}

"use strict";

let scrollTypeServiceIsInstantiated = false;

class ScrollTypeService {
    btnState="";
    scrollSteps=100;
    scrollTimer=50;
    scrollDelay=0;
    hoverTimeoutIds={};
    constructor() {
        if (scrollTypeServiceIsInstantiated) {
            throw new Error("ScrollTypeService is already instantiated.");
        }
        scrollTypeServiceIsInstantiated = true;
    }
    setScrollType=(value, delay = 0) => {
        this.btnState = value;
        this.scrollDelay = delay;
        this.setBtnScroll();
    };
    setBtnScroll=() => {
        let intervalUp = null;
        let intervalDown = null;
        const buttonsList = [ {
            name: "scroll_down",
            intervalRef: intervalDown
        }, {
            name: "scroll_up",
            intervalRef: intervalUp
        } ];
        buttonsList.forEach((scrollButton => {
            domServiceInstance.removeButtonsInDom(scrollButton.name);
            if (this.hoverTimeoutIds[scrollButton.name]) {
                clearTimeout(this.hoverTimeoutIds[scrollButton.name]);
                this.hoverTimeoutIds[scrollButton.name] = null;
            }
            if (scrollButton.intervalRef) {
                clearInterval(scrollButton.intervalRef);
                scrollButton.intervalRef = null;
            }
        }));
        if (this.btnState !== DEFAULT_VALUE) {
            buttonsList.forEach((button => {
                domServiceInstance.addButtonsInDom(button.name, true);
                let btnScroll = document.querySelector(`#${CONTAINER_BUTTONS_ID}__${button.name}`);
                let scrollDir = button.name.includes("up") ? -1 : button.name.includes("down") ? 1 : 0;
                let scrollBy = scrollDir * this.scrollSteps;
                if (this.btnState === "scrollOnMouseover") {
                    btnScroll.addEventListener("mouseenter", (() => {
                        if (this.scrollDelay > 0) {
                            if (this.hoverTimeoutIds[button.name]) {
                                clearTimeout(this.hoverTimeoutIds[button.name]);
                            }
                            this.hoverTimeoutIds[button.name] = window.setTimeout((() => {
                                this.startScrolling(button, scrollBy);
                                this.hoverTimeoutIds[button.name] = null;
                            }), this.scrollDelay);
                        } else {
                            this.startScrolling(button, scrollBy);
                        }
                    }));
                    btnScroll.addEventListener("mouseleave", (() => this.stopScrolling(button)));
                } else {
                    btnScroll.addEventListener("click", (() => {
                        window.scrollBy(0, scrollBy);
                    }));
                }
            }));
        }
    };
    startScrolling(button, scrollBy) {
        if (button.intervalRef) {
            clearInterval(button.intervalRef);
        }
        button.intervalRef = setInterval((() => {
            window.scrollBy(0, scrollBy);
        }), this.scrollTimer);
    }
    stopScrolling(button) {
        if (this.hoverTimeoutIds[button.name]) {
            clearTimeout(this.hoverTimeoutIds[button.name]);
            this.hoverTimeoutIds[button.name] = null;
        }
        if (button.intervalRef) {
            clearInterval(button.intervalRef);
            button.intervalRef = null;
        }
    }
}

"use strict";

let skipToContentServiceIsInstantiated;

class SkipToContentService {
    constructor() {
        if (skipToContentServiceIsInstantiated) {
            throw new Error("SkipToContentService is already instantiated.");
        }
        skipToContentServiceIsInstantiated = true;
    }
    setSkipToContent=() => {
        this.goToMain();
    };
    goToMain=() => {
        let mainElement;
        mainElement = document.querySelector("main") || document.querySelector('[role="main"]') || document.querySelector('[id="main"]') || document.querySelector('[class="main"]') || document.querySelector('[id="content"]') || document.querySelector('[class="content"]');
        if (mainElement) {
            mainElement.tabIndex = -1;
            mainElement.focus();
        }
    };
}

"use strict";

let stopAnimationsServiceIsInstantiated;

class StopAnimationsService {
    imgClass=`${PREFIX}stop-animations--img`;
    canvasClass=`${PREFIX}stop-animations--canvas`;
    mediaClass=`${PREFIX}stop-animations--media`;
    constructor() {
        if (stopAnimationsServiceIsInstantiated) {
            throw new Error("StopAnimationsService is already instantiated.");
        }
        stopAnimationsServiceIsInstantiated = true;
    }
    styleStopAnimations=`\n\t\t*, *::before, *::after {\n\t\t\tanimation: none !important;\n\t\t\tanimation-fill-mode: forwards !important;\n\t\t\ttransition: none !important;\n\t\t\ttransition-duration: 0.00001s !important;\n\t\t}\n\t`;
    setStopAnimations=value => {
        this.unFreezeAllAnimations();
        stylesServiceInstance.removeStyle("stop-animations");
        if (value !== DEFAULT_VALUE) {
            stylesServiceInstance.setStyle("stop-animations", this.styleStopAnimations);
            this.freezeAllAnimations();
        }
    };
    freezeAnimation=img => {
        const width = img.width;
        const height = img.height;
        const alt = img.alt;
        let canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.title = alt;
        canvas.classList.add(this.canvasClass);
        canvas.setAttribute("aria-hidden", "true");
        img.classList.add(this.imgClass);
        let freeze = () => {
            canvas.getContext("2d").drawImage(img, 0, 0, width, height);
            canvas.style.position = "absolute";
            img.parentNode.insertBefore(canvas, img);
            img.style.opacity = 0;
        };
        if (img.complete) {
            freeze();
        } else {
            img.addEventListener("load", freeze, true);
        }
    };
    freezeAllAnimations=() => {
        document.querySelectorAll('img:is([src$=".gif"], [src$=".png"], [src$=".webp"], [src$=".avif"])').forEach((img => {
            this.freezeAnimation(img);
        }));
        document.querySelectorAll("audio, video").forEach((media => {
            if (!media.paused) {
                media.classList.add(this.mediaClass);
                media.pause();
            }
        }));
    };
    unFreezeAllAnimations=() => {
        document.querySelectorAll(`.${this.canvasClass}`).forEach((canvas => {
            canvas.remove();
        }));
        document.querySelectorAll(`.${this.imgClass}`).forEach((img => {
            img.style.opacity = 1;
        }));
        document.querySelectorAll(`.${this.mediaClass}`).forEach((media => {
            media.classList.remove(this.mediaClass);
            media.play();
        }));
    };
}

"use strict";

let textSizeServiceIsInstantiated;

class TextSizeService {
    constructor() {
        if (textSizeServiceIsInstantiated) {
            throw new Error("TextSizeService is already instantiated.");
        }
        textSizeServiceIsInstantiated = true;
    }
    setFontSize=value => {
        const nbValue = Number(value);
        const fontSize = value === DEFAULT_VALUE ? null : `${value}%`;
        document.documentElement.style.fontSize = fontSize;
        const lineHeight = !isNaN(nbValue) && nbValue >= 130 ? `${.75 * nbValue / 100}` : DEFAULT_VALUE;
        document.documentElement.style.lineHeight = lineHeight;
        const layoutState = nbValue >= 200 ? "active" : DEFAULT_VALUE;
        deleteLayoutServiceInstance.setDeleteLayout(layoutState);
    };
}

"use strict";

let textSpacingServiceIsInstantiated;

class TextSpacingService {
    constructor() {
        if (textSpacingServiceIsInstantiated) {
            throw new Error("TextSpacingService is already instantiated.");
        }
        textSpacingServiceIsInstantiated = true;
    }
    setSpacingText=value => {
        const spacingTextValues = [ {
            name: "spacingTextSmall",
            wordSpacing: ".10em",
            lineHeight: "2em",
            letterSpacing: ".0625em"
        }, {
            name: "spacingTextBig",
            wordSpacing: ".25em",
            lineHeight: "2.5em",
            letterSpacing: ".25em"
        }, {
            name: "spacingTextHuge",
            wordSpacing: ".5em",
            lineHeight: "3em",
            letterSpacing: ".5em"
        } ];
        if (value === DEFAULT_VALUE) {
            stylesServiceInstance.removeStyle("text-spacing");
        } else {
            let objSpacingText = spacingTextValues?.find((o => o.name === value));
            let styleSpacingText = `\n\t\t\t\t*:not(${APP_NAME}) {\n\t\t\t\t\tword-spacing: ${objSpacingText.wordSpacing} !important;\n\t\t\t\t\tline-height: ${objSpacingText.lineHeight} !important;\n\t\t\t\t\tletter-spacing: ${objSpacingText.letterSpacing} !important;\n\t\t\t\t}\n\t\t\t`;
            stylesServiceInstance.setStyle("text-spacing", styleSpacingText);
        }
    };
}

"use strict";

let zoomServiceIsInstantiated;

class ZoomService {
    constructor() {
        if (zoomServiceIsInstantiated) {
            throw new Error("ZoomService is already instantiated.");
        }
        zoomServiceIsInstantiated = true;
    }
    setZoom=value => {
        const nbValue = Number(value);
        const zoomValue = value === DEFAULT_VALUE ? null : (nbValue / 100).toString();
        const noZoomValue = value === DEFAULT_VALUE ? null : (100 / nbValue).toString();
        const zoomStyle = `\n\t\tbody {\n\t\t\tzoom: ${zoomValue};\n\t\t}\n\t\t${APP_NAME}, body > [id^=${PREFIX}], body::-webkit-scrollbar {\n\t\t\tzoom: ${noZoomValue} !important;\n\t\t}\n\t\t`;
        stylesServiceInstance.setStyle("zoom", zoomStyle);
        const layoutState = nbValue >= 300 ? "active" : DEFAULT_VALUE;
        deleteLayoutServiceInstance.setDeleteLayout(layoutState);
    };
}

"use strict";

let cursorAspectServiceIsInstantiated;

class CursorAspectService {
    colorCursorValues=[ {
        fill: "white",
        stroke: "black"
    }, {
        fill: "ivory",
        stroke: "black"
    }, {
        fill: "blue",
        stroke: "white"
    }, {
        fill: "red",
        stroke: "black"
    }, {
        fill: "yellow",
        stroke: "black"
    }, {
        fill: "green",
        stroke: "white"
    }, {
        fill: "black",
        stroke: "white"
    } ];
    getOSDefaultCursorColor=() => {
        const userAgent = navigator.userAgent.toLowerCase();
        const isWindows = userAgent.includes("win");
        return isWindows ? "white" : "black";
    };
    constructor() {
        if (cursorAspectServiceIsInstantiated) {
            throw new Error("CursorAspectService is already instantiated.");
        }
        cursorAspectServiceIsInstantiated = true;
    }
    drawCursor=(type, size, color, strokeWidth) => {
        let stroke = this.colorCursorValues.find((o => o.fill === color))?.stroke;
        let path = "";
        switch (type) {
          case "pointer":
            path = "M43.074 4C52.2 4 52.2 13.064 52.2 13.064v52.368-21.653s1.014-9.063 10.14-9.063c9.127 0 10.141 8.56 10.141 8.56v23.666-15.106s2.535-8.056 9.633-8.056c7.099 0 9.126 8.056 9.126 8.056v19.638-9.064s2.029-8.56 10.141-8.56S110 62.41 110 62.41V99.17c-1.014 9.567-11.661 19.806-21.802 23.162-6.084 2.015-31.434 2.015-39.547 1.008-8.112-1.008-19.342-9.463-24.843-20.142C13.967 84.095 6.779 70.803 4.54 64.425c-2.12-6.043 2.535-10.575 4.563-11.582 2.028-1.007 7.099-2.743 13.69 4.028 5.152 5.293 10.647 17.12 10.647 17.12V13.065S33.948 4 43.074 4Z";
            break;

          case "text":
            path = "M14.857 69.158h7.857v39.053c0 4.053-3.442 7.473-7.857 7.473H8.286c-2.844 0-5.286 2.235-5.286 5.158C3 123.765 5.442 126 8.286 126h6.571c5.134 0 9.793-2.029 13.143-5.319 3.35 3.29 8.009 5.319 13.143 5.319h6.571c2.844 0 5.286-2.235 5.286-5.158 0-2.923-2.442-5.158-5.286-5.158h-6.571c-4.415 0-7.857-3.42-7.857-7.473V69.158h7.857c2.843 0 5.286-2.235 5.286-5.158 0-2.923-2.443-5.158-5.286-5.158h-7.857V19.79c0-4.054 3.442-7.474 7.857-7.474h6.571c2.844 0 5.286-2.235 5.286-5.158C53 4.235 50.558 2 47.714 2h-6.571C36.009 2 31.35 4.03 28 7.319 24.65 4.029 19.991 2 14.857 2H8.286C5.442 2 3 4.235 3 7.158c0 2.923 2.442 5.158 5.286 5.158h6.571c4.415 0 7.857 3.42 7.857 7.473v39.053h-7.857c-2.843 0-5.286 2.235-5.286 5.158 0 2.923 2.443 5.158 5.286 5.158Z";
            break;

          case "default":
          default:
            path = "M5 6.2a1 1 0 0 1 1.7-.8l76.5 66a1 1 0 0 1-.6 1.8l-32.1 2.5a1 1 0 0 0-.8 1.4l17.8 36.8a1 1 0 0 1-.5 1.3l-17 7.4c-.5.2-1 0-1.3-.5l-17-36.8a1 1 0 0 0-1.6-.4L6.6 103.5a1 1 0 0 1-1.6-.7V6.2Z";
            break;
        }
        return `<svg width="${size}" height="${size}" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><path fill="${color}" d="${path}" stroke="${stroke}" stroke-width="${strokeWidth}"/></svg>`;
    };
    setCursor=value => {
        if (value === DEFAULT_VALUE) {
            stylesServiceInstance.removeStyle("cursor-aspect");
        } else if (value) {
            let color = value.split("_")[1] === DEFAULT_VALUE ? this.getOSDefaultCursorColor() : value.split("_")[1];
            let size = value.split("_")[0] === "bigCursor" ? CURSOR_SIZE_BIG : CURSOR_SIZE_HUGE;
            let styleCursor = `\n\t\t\t\t*:not(${APP_NAME}) {\n\t\t\t\t\tcursor: url('data:image/svg+xml;utf8,${this.drawCursor("default", size, color, 6)}') 0 0, default !important;\n\t\t\t\t}\n\n\t\t\t\ta:link,\n\t\t\t\ta:visited,\n\t\t\t\tbutton {\n\t\t\t\t\tcursor: url('data:image/svg+xml;utf8,${this.drawCursor("pointer", size, color, 6)}') ${size / 3} 0, pointer !important;\n\t\t\t\t}\n\n\t\t\t\th1, h2, h3, h4, h5, h6,\n\t\t\t\tp, ul, ol, dl, blockquote,\n\t\t\t\tpre, td, th,\n\t\t\t\tinput, textarea, legend {\n\t\t\t\t\tcursor: url('data:image/svg+xml;utf8,${this.drawCursor("text", size, color, 4)}') ${size / 4} ${size / 4}, text !important;\n\t\t\t\t}\n\t\t\t`;
            stylesServiceInstance.setStyle("cursor-aspect", styleCursor);
        }
    };
}

"use strict";

let stringServiceIsInstantiated;

class StringService {
    constructor() {
        if (stringServiceIsInstantiated) {
            throw new Error("StringService is already instantiated.");
        }
        stringServiceIsInstantiated = true;
    }
    normalizeID(string) {
        return string?.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\s]/g, "").split("-").join("");
    }
    normalizeSettingName(string) {
        return string?.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace("app-", "").normalize("NFD").replace(/[\u0300-\u036f\s]/g, "");
    }
    normalizeSettingCamelCase(string) {
        return string?.replace("app-", "").normalize("NFD").replace(/[\u0300-\u036f\s]/g, "").replace(/-./g, (x => x[1].toUpperCase()));
    }
    capitalizeFirstLetter=string => string.charAt(0).toUpperCase() + string.slice(1);
}

"use strict";

let stylesServiceIsInstantiated;

class StylesService {
    prefixStyle=`${PREFIX}style-`;
    constructor() {
        if (stylesServiceIsInstantiated) {
            throw new Error("StylesService is already instantiated.");
        }
        stylesServiceIsInstantiated = true;
    }
    setStyle=(name, style) => {
        if (document.querySelectorAll(`#${this.prefixStyle}${name}`).length === 0) {
            let styleElement = document.createElement("style");
            styleElement.setAttribute("id", `${this.prefixStyle}${name}`);
            styleElement.innerHTML = style;
            document.head.appendChild(styleElement);
        } else {
            document.querySelector(`#${this.prefixStyle}${name}`).innerHTML = style;
        }
    };
    removeStyle=name => {
        document.querySelector(`#${this.prefixStyle}${name}`)?.remove();
    };
}

"use strict";

"use strict";

const pathServiceInstance = new PathService;

Object.freeze(pathServiceInstance);

const appPath = pathServiceInstance.path;

const domServiceInstance = new DomService;

Object.freeze(domServiceInstance);

const i18nServiceInstance = new I18nService;

Object.freeze(i18nServiceInstance);

const iconsServiceInstance = new IconsService;

Object.freeze(iconsServiceInstance);

const filesServiceInstance = new FilesService;

Object.freeze(filesServiceInstance);

const modeOfUseServiceInstance = new ModeOfUseService;

Object.freeze(modeOfUseServiceInstance);

const stylesServiceInstance = new StylesService;

Object.freeze(stylesServiceInstance);

const stringServiceInstance = new StringService;

Object.freeze(stringServiceInstance);

const categoriesServiceInstance = new CategoriesService;

Object.seal(categoriesServiceInstance);

const localStorageServiceInstance = new LocalStorageService;

Object.seal(localStorageServiceInstance);

const dragDropServiceInstance = new DragDropService;

Object.seal(dragDropServiceInstance);

const routeServiceInstance = new RouteService;

Object.seal(routeServiceInstance);

const capitalLettersServiceInstance = new CapitalLettersService;

Object.seal(capitalLettersServiceInstance);

const clearlyLinksServiceInstance = new ClearlyLinksService;

Object.seal(clearlyLinksServiceInstance);

const clickFaciliteServiceInstance = new ClickFaciliteService;

Object.seal(clickFaciliteServiceInstance);

const colorContrastServiceInstance = new ColorContrastService;

Object.seal(colorContrastServiceInstance);

const colorReadServiceInstance = new ColorReadService;

Object.seal(colorReadServiceInstance);

const cursorAspectServiceInstance = new CursorAspectService;

Object.seal(cursorAspectServiceInstance);

const deleteBackgroundImagesServiceInstance = new DeleteBackgroundImagesService;

Object.seal(deleteBackgroundImagesServiceInstance);

const deleteLayoutServiceInstance = new DeleteLayoutService;

Object.seal(deleteLayoutServiceInstance);

const focusAspectServiceInstance = new FocusAspectService;

Object.seal(focusAspectServiceInstance);

const fontFamilyServiceInstance = new FontFamilyService;

Object.seal(fontFamilyServiceInstance);

const linkStyleServiceInstance = new LinkStyleService;

Object.seal(linkStyleServiceInstance);

const magnifierServiceInstance = new MagnifierService;

Object.seal(magnifierServiceInstance);

const marginAlignServiceInstance = new MarginAlignService;

Object.seal(marginAlignServiceInstance);

const navigationAutoServiceInstance = new NavigationAutoService;

Object.seal(navigationAutoServiceInstance);

const navigationButtonsServiceInstance = new NavigationButtonsService;

Object.seal(navigationButtonsServiceInstance);

const readAloudServiceInstance = new ReadAloudService;

Object.seal(readAloudServiceInstance);

const readingGuideServiceInstance = new ReadingGuideService;

Object.seal(readingGuideServiceInstance);

const readingPageServiceInstance = new ReadingPageService;

Object.seal(readingPageServiceInstance);

const restartTopLeftServiceInstance = new RestartTopLeftService;

Object.seal(restartTopLeftServiceInstance);

const scrollAspectServiceInstance = new ScrollAspectService;

Object.seal(scrollAspectServiceInstance);

const scrollTypeServiceInstance = new ScrollTypeService;

Object.seal(scrollTypeServiceInstance);

const skipToContentServiceInstance = new SkipToContentService;

Object.seal(skipToContentServiceInstance);

const stopAnimationsServiceInstance = new StopAnimationsService;

Object.seal(stopAnimationsServiceInstance);

const textSizeServiceInstance = new TextSizeService;

Object.seal(textSizeServiceInstance);

const textSpacingServiceInstance = new TextSpacingService;

Object.seal(textSpacingServiceInstance);

const zoomServiceInstance = new ZoomService;

Object.seal(zoomServiceInstance);

const globalSettingsServices = [ {
    name: "capitalLetters",
    instanceService: capitalLettersServiceInstance.setCapitalLetters.bind(capitalLettersServiceInstance),
    value: DEFAULT_VALUE
}, {
    name: "clearlyLinks",
    instanceService: clearlyLinksServiceInstance.setClearlyLinks.bind(clearlyLinksServiceInstance),
    value: DEFAULT_VALUE
}, {
    name: "clickFacilite",
    instanceService: clickFaciliteServiceInstance.setClickFacilite.bind(clickFaciliteServiceInstance),
    value: DEFAULT_VALUE
}, {
    name: "colorContrast",
    instanceService: colorContrastServiceInstance.setColorsContrasts.bind(colorContrastServiceInstance),
    value: DEFAULT_VALUE
}, {
    name: "colorRead",
    instanceService: colorReadServiceInstance.setColorRead.bind(colorReadServiceInstance),
    value: DEFAULT_VALUE
}, {
    name: "cursorAspect",
    instanceService: cursorAspectServiceInstance.setCursor.bind(cursorAspectServiceInstance),
    value: DEFAULT_VALUE
}, {
    name: "deleteBackgroundImages",
    instanceService: deleteBackgroundImagesServiceInstance.setDeleteBackgroundImages.bind(deleteBackgroundImagesServiceInstance),
    value: DEFAULT_VALUE
}, {
    name: "focusAspect",
    instanceService: focusAspectServiceInstance.setFocus.bind(focusAspectServiceInstance),
    value: DEFAULT_VALUE
}, {
    name: "fontFamily",
    instanceService: fontFamilyServiceInstance.setFontFamily.bind(fontFamilyServiceInstance),
    value: DEFAULT_VALUE
}, {
    name: "linkStyle",
    instanceService: linkStyleServiceInstance.setLinkStyle.bind(linkStyleServiceInstance),
    value: DEFAULT_VALUE
}, {
    name: "magnifier",
    instanceService: magnifierServiceInstance.setMagnifier.bind(magnifierServiceInstance),
    value: DEFAULT_VALUE
}, {
    name: "marginAlign",
    instanceService: marginAlignServiceInstance.setMargin.bind(marginAlignServiceInstance),
    value: DEFAULT_VALUE
}, {
    name: "navigationAuto",
    instanceService: navigationAutoServiceInstance.setNavigationAuto.bind(navigationAutoServiceInstance),
    value: DEFAULT_VALUE
}, {
    name: "navigationButtons",
    instanceService: navigationButtonsServiceInstance.setNavigationButtons.bind(navigationButtonsServiceInstance),
    value: DEFAULT_VALUE
}, {
    name: "readAloud",
    instanceService: readAloudServiceInstance.setReadAloud.bind(readAloudServiceInstance),
    value: DEFAULT_VALUE
}, {
    name: "readingGuide",
    instanceService: readingGuideServiceInstance.setReadingMaskGuide.bind(readingGuideServiceInstance),
    value: DEFAULT_VALUE
}, {
    name: "scroll",
    instanceService: scrollAspectServiceInstance.setScrollAspect.bind(scrollAspectServiceInstance),
    value: DEFAULT_VALUE
}, {
    name: "stopAnimations",
    instanceService: stopAnimationsServiceInstance.setStopAnimations.bind(stopAnimationsServiceInstance),
    value: DEFAULT_VALUE
}, {
    name: "textSize",
    instanceService: textSizeServiceInstance.setFontSize.bind(textSizeServiceInstance),
    value: DEFAULT_VALUE
}, {
    name: "textSpacing",
    instanceService: textSpacingServiceInstance.setSpacingText.bind(textSpacingServiceInstance),
    value: DEFAULT_VALUE
}, {
    name: "zoom",
    instanceService: zoomServiceInstance.setZoom.bind(zoomServiceInstance),
    value: DEFAULT_VALUE
} ];

const pauseServiceInstance = new PauseService;

Object.freeze(pauseServiceInstance);

"use strict";

const template = document.createElement("template");

template.innerHTML = `\n<div data-bs-theme="light" style="display:none">\n\t<button type="button" class="btn btn-icon btn-primary btn-lg sc-confort-plus" id="confort" data-i18n-title="mainButton">\n\t\t<span class="visually-hidden" data-i18n="mainButton"></span>\n\t\t<app-icon data-size="3em" data-name="Accessibility"></app-icon>\n\t\t<span id="pause-indicator" class="sc-confort-plus-pause-icon">\n\t\t\t<app-icon data-size="2em" data-name="Pause"></app-icon>\n\t\t</span>\n\t</button>\n\t<app-toolbar class="bg-body position-fixed top-0 end-0" id="${PREFIX}toolbar"></app-toolbar>\n</div>\n`;

class AppComponent extends HTMLElement {
    confortPlusBtn=null;
    confortPlusToolbar=null;
    closeBtn=null;
    pauseIndicator=null;
    link;
    handler;
    pressedKeys=new Set;
    constructor() {
        super();
        this.attachShadow({
            mode: "open"
        });
        this?.shadowRoot?.appendChild(template.content.cloneNode(true));
        this.link = document.createElement("link");
        this.link.rel = "stylesheet";
        this.link.href = `${appPath}css/styles.min.css`;
        this.link.onload = () => {
            this?.shadowRoot?.querySelector("[data-bs-theme]").removeAttribute("style");
        };
        this.shadowRoot?.appendChild(this.link);
        this.handler = this.createHandler();
    }
    connectedCallback() {
        iconsServiceInstance.loadSprite(this.shadowRoot);
        setTimeout((() => {
            i18nServiceInstance.translate(this.shadowRoot);
        }));
        this.confortPlusBtn = this?.shadowRoot?.getElementById("confort");
        this.closeBtn = this?.shadowRoot?.getElementById("close-toolbar");
        this.pauseIndicator = this?.shadowRoot?.getElementById("pause-indicator");
        this.confortPlusToolbar = this?.shadowRoot?.getElementById(`${PREFIX}toolbar`);
        if (!this.confortPlusBtn || !this.confortPlusToolbar) {
            return;
        }
        localStorageServiceInstance.getItem("is-opened").then((isOpened => {
            if (isOpened === "true") {
                this.showToolbar();
            } else {
                this.hideToolbar();
            }
        }));
        this.setPauseIndicator();
        dragDropServiceInstance.init(this.confortPlusBtn);
        dragDropServiceInstance.enable();
        this.confortPlusToolbar.addEventListener("closeEvent", this.handler);
        this.confortPlusBtn.addEventListener("click", this.handler);
        window.addEventListener("keydown", this.handleKeyDown);
        window.addEventListener("keyup", this.handleKeyUp);
    }
    disconnectedCallback() {
        this.confortPlusToolbar?.removeEventListener("closeEvent", this.handler);
        this.confortPlusBtn?.removeEventListener("click", this.handler);
        window.removeEventListener("keydown", this.handleKeyDown);
        window.removeEventListener("keyup", this.handleKeyUp);
    }
    handleKeyDown=event => {
        this.pressedKeys.add(event.key);
        if (event.shiftKey && this.pressedKeys.has("R") && this.pressedKeys.has("A") && this.pressedKeys.has("Z")) {
            this.resetAction();
            this.pressedKeys.clear();
        }
    };
    handleKeyUp=event => {
        this.pressedKeys.delete(event.key);
    };
    resetAction=() => {
        globalSettingsServices.forEach((service => {
            service.instanceService(DEFAULT_VALUE);
        }));
        colorReadServiceInstance.resetColorOverrides().then((() => localStorageServiceInstance.getItem("modeOfUse"))).then((json => {
            const activeMode = json.modes.find((mode => mode[json.selectedMode]));
            activeMode?.[json.selectedMode]?.forEach((settingWrapper => {
                const setting = Object.values(settingWrapper)[0];
                setting.valueSelected = 0;
            }));
            localStorageServiceInstance.setItem("modeOfUse", json);
        }));
    };
    createHandler=() => event => {
        switch (event.type) {
          case "closeEvent":
            this.hideToolbar();
            break;

          case "click":
            this.showToolbar();
            break;

          default:
            break;
        }
    };
    showToolbar=() => {
        dragDropServiceInstance.disable();
        this.setContainerButtonsPosition(BTN_RIGHT_POS_OPEN);
        this.confortPlusToolbar.classList.remove("close");
        this.confortPlusBtn.classList.add("d-none");
        this.closeBtn?.focus();
        localStorageServiceInstance.setItem("is-opened", "true");
    };
    hideToolbar=() => {
        this.setContainerButtonsPosition(BTN_RIGHT_POS_DEFAULT);
        this.confortPlusToolbar.classList.add("close");
        this.confortPlusBtn.classList.remove("d-none");
        this.confortPlusBtn?.focus();
        localStorageServiceInstance.setItem("is-opened", "false");
        this.setPauseIndicator();
        dragDropServiceInstance.enable();
    };
    setContainerButtonsPosition=position => {
        if (document.querySelector(`#${CONTAINER_BUTTONS_ID}`)) {
            document.querySelector(`#${CONTAINER_BUTTONS_ID}`).style.right = position;
        }
    };
    setPauseIndicator=() => {
        localStorageServiceInstance.getItem("is-paused").then((isPaused => {
            this.pauseIndicator.hidden = !isPaused;
            this.confortPlusBtn.classList.toggle("sc-confort-plus--paused", isPaused ?? false);
        }));
    };
}

customElements.define(APP_NAME, AppComponent);

"use strict";

class AbstractSetting extends HTMLElement {
    static observedAttributes=[ "data-values" ];
    settingBtn=null;
    modalBtn=null;
    canEdit=false;
    activesValues;
    separator=",";
    name="";
    handler;
    callback;
    constructor() {
        super();
        this.canEdit = this.dataset?.canEdit === "true" || this.canEdit;
        this.name = stringServiceInstance.normalizeSettingName(this.tagName);
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.settingBtn = this.querySelector("app-btn-setting");
        this.modalBtn = this.querySelector("app-btn-modal");
        this.settingBtn?.setAttribute("data-name", this.name);
        this.modalBtn?.setAttribute("data-name", this.name);
        this.setSettingBtn(this.activesValues);
        if (this.canEdit) {
            this.modalBtn?.classList.remove("d-none");
        }
        this.settingBtn?.addEventListener("changeSettingEvent", this.handler);
    }
    disconnectedCallback() {
        this.modalBtn?.removeEventListener("clickModalEvent", this.handler);
        this.settingBtn?.removeEventListener("changeSettingEvent", this.handler);
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if ("data-values" === name) {
            const newValues = JSON.parse(newValue);
            if (modeOfUseServiceInstance.pendingFeedbackSetting === this.name && this.settingBtn) {
                const customValue = newValues.values.split(",")[3] || "";
                if (customValue) {
                    const label = this.settingBtn.getValueLabel(customValue);
                    this.settingBtn.showNewValueAdded(label);
                }
                modeOfUseServiceInstance.clearPendingFeedbackSetting();
            }
            this.activesValues = newValues;
            this.setSettingBtn(this.activesValues);
            if (this.callback) {
                this.callback(this.activesValues?.values.split(",")[this.activesValues?.valueSelected]);
            }
        }
    }
    setSettingBtn=activesValues => {
        this.settingBtn?.setAttribute("data-values", activesValues?.values);
        this.settingBtn?.setAttribute("data-active-value", activesValues?.valueSelected.toString());
        this.modalBtn?.setAttribute("data-value", i18nServiceInstance.getMessage(activesValues?.values?.split(",")[activesValues?.valueSelected]));
    };
    setCallback=callback => {
        this.callback = callback;
    };
    createHandler=() => event => {
        switch (event.type) {
          case "changeSettingEvent":
            this.changeSettingEvent(event);
            break;
        }
    };
    changeSettingEvent=event => {
        let newIndex = event.detail.index;
        let newValue = event.detail.value;
        modeOfUseServiceInstance.setSettingValue(this.name, newIndex).then((success => {
            if (!success) {
                this.callback(newValue);
                this.modalBtn?.setAttribute("data-value", i18nServiceInstance.getMessage(newValue));
            }
        }));
    };
}

"use strict";

const tmplCapitalLetters = document.createElement("template");

tmplCapitalLetters.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n</div>\n`;

class CapitalLettersComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,uppercase,capitalize",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(capitalLettersServiceInstance.setCapitalLetters.bind(this));
        this.appendChild(tmplCapitalLetters.content.cloneNode(true));
    }
}

customElements.define("app-capital-letters", CapitalLettersComponent);

"use strict";

const tmplClearlyLinks = document.createElement("template");

tmplClearlyLinks.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n</div>\n`;

class ClearlyLinksComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,bold_underline,bold_boxed",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(clearlyLinksServiceInstance.setClearlyLinks.bind(this));
        this.appendChild(tmplClearlyLinks.content.cloneNode(true));
    }
}

customElements.define("app-clearly-links", ClearlyLinksComponent);

"use strict";

const tmplClickFacilite = document.createElement("template");

tmplClickFacilite.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n\t<app-btn-modal class="d-none"></app-btn-modal>\n</div>\n`;

class ClickFaciliteComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,bigZone,longClick_delay2",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(clickFaciliteServiceInstance.setClickFacilite.bind(this));
        this.appendChild(tmplClickFacilite.content.cloneNode(true));
    }
}

customElements.define("app-click-facilite", ClickFaciliteComponent);

"use strict";

const tmplColorContrast = document.createElement("template");

tmplColorContrast.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n\t<app-btn-modal class="d-none"></app-btn-modal>\n</div>\n`;

class ColorContrastComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,reinforcedContrasts,ivory_black",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(colorContrastServiceInstance.setColorsContrasts.bind(this));
        this.appendChild(tmplColorContrast.content.cloneNode(true));
    }
}

customElements.define("app-color-contrast", ColorContrastComponent);

"use strict";

const tmplColorRead = document.createElement("template");

tmplColorRead.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n\t<app-btn-modal class="d-none"></app-btn-modal>\n</div>\n`;

class ColorReadComponent extends AbstractSetting {
    activesValues={
        values: `${DEFAULT_VALUE},splitSyllables_word,colorSyllables_word,darkBgColor_word,lightBgColor_word`,
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(colorReadServiceInstance.setColorRead.bind(this));
        this.appendChild(tmplColorRead.content.cloneNode(true));
    }
}

customElements.define("app-color-read", ColorReadComponent);

"use strict";

const tmplCursorAspect = document.createElement("template");

tmplCursorAspect.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n\t<app-btn-modal class="d-none"></app-btn-modal>\n</div>\n`;

class CursorAspectComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,big_black,huge_black",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(cursorAspectServiceInstance.setCursor.bind(this));
        this.appendChild(tmplCursorAspect.content.cloneNode(true));
    }
}

customElements.define("app-cursor-aspect", CursorAspectComponent);

"use strict";

const tmplDeleteBackgroundImages = document.createElement("template");

tmplDeleteBackgroundImages.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n</div>\n`;

class DeleteBackgroundImagesComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,backgroundTransparent,backgroundForegroundTransparent",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(deleteBackgroundImagesServiceInstance.setDeleteBackgroundImages.bind(this));
        this.appendChild(tmplDeleteBackgroundImages.content.cloneNode(true));
    }
}

customElements.define("app-delete-background-images", DeleteBackgroundImagesComponent);

"use strict";

const tmplFocusAspect = document.createElement("template");

tmplFocusAspect.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n\t<app-btn-modal class="d-none"></app-btn-modal>\n</div>\n`;

class FocusAspectComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,big_black,huge_black",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(focusAspectServiceInstance.setFocus.bind(this));
        this.appendChild(tmplFocusAspect.content.cloneNode(true));
    }
}

customElements.define("app-focus-aspect", FocusAspectComponent);

"use strict";

const tmplFontFamily = document.createElement("template");

tmplFontFamily.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n\t<app-btn-modal class="d-none"></app-btn-modal>\n</div>\n`;

class FontFamilyComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,AccessibleDfA,HelveticaNeue",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(fontFamilyServiceInstance.setFontFamily.bind(this));
        this.appendChild(tmplFontFamily.content.cloneNode(true));
    }
}

customElements.define("app-font-family", FontFamilyComponent);

"use strict";

const tmplLinkStyle = document.createElement("template");

tmplLinkStyle.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n\t<app-btn-modal class="d-none"></app-btn-modal>\n</div>\n`;

class LinkStyleComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,darkblue_orange_brown,lightblue_orange_lightgreen",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(linkStyleServiceInstance.setLinkStyle.bind(this));
        this.appendChild(tmplLinkStyle.content.cloneNode(true));
    }
}

customElements.define("app-link-style", LinkStyleComponent);

"use strict";

const tmplMagnifier = document.createElement("template");

tmplMagnifier.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n\t<app-btn-modal class="d-none"></app-btn-modal>\n</div>\n`;

class MagnifierComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,zoom2,zoom5",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(magnifierServiceInstance.setMagnifier.bind(this));
        this.appendChild(tmplMagnifier.content.cloneNode(true));
    }
}

customElements.define("app-magnifier", MagnifierComponent);

"use strict";

const tmplMarginAlign = document.createElement("template");

tmplMarginAlign.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n\t<app-btn-modal class="d-none"></app-btn-modal>\n</div>\n`;

class MarginAlignComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,alignLeft,marginLeft",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(marginAlignServiceInstance.setMargin.bind(this));
        this.appendChild(tmplMarginAlign.content.cloneNode(true));
    }
}

customElements.define("app-margin-align", MarginAlignComponent);

"use strict";

const tmplNavigationAuto = document.createElement("template");

tmplNavigationAuto.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n\t<app-btn-modal class="d-none"></app-btn-modal>\n</div>\n`;

class NavigationAutoComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,autoFocus_delay2",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(navigationAutoServiceInstance.setNavigationAuto.bind(this));
        this.appendChild(tmplNavigationAuto.content.cloneNode(true));
    }
}

customElements.define("app-navigation-auto", NavigationAutoComponent);

"use strict";

const tmplNavigationButtons = document.createElement("template");

tmplNavigationButtons.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n\t<app-btn-modal class="d-none"></app-btn-modal>\n</div>\n`;

class NavigationButtonsComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,scrollSet_clicAction,navigationSet_clicAction,fullSet_clicAction",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(navigationButtonsServiceInstance.setNavigationButtons.bind(this));
        this.appendChild(tmplNavigationButtons.content.cloneNode(true));
    }
}

customElements.define("app-navigation-buttons", NavigationButtonsComponent);

"use strict";

const tmplReadAloud = document.createElement("template");

tmplReadAloud.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n\t<app-btn-modal class="d-none"></app-btn-modal>\n</div>\n`;

class ReadAloudComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,sentence,paragraph",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(readAloudServiceInstance.setReadAloud.bind(this));
        this.appendChild(tmplReadAloud.content.cloneNode(true));
    }
}

customElements.define("app-read-aloud", ReadAloudComponent);

"use strict";

const tmplReadingGuide = document.createElement("template");

tmplReadingGuide.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n\t<app-btn-modal class="d-none"></app-btn-modal>\n</div>\n`;

class ReadingGuideComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,ruleGuide,maskGuide,alternatingLinesGuide",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(readingGuideServiceInstance.setReadingMaskGuide.bind(this));
        this.appendChild(tmplReadingGuide.content.cloneNode(true));
    }
}

customElements.define("app-reading-guide", ReadingGuideComponent);

"use strict";

const tmplReadingPage = document.createElement("template");

tmplReadingPage.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n</div>\n`;

class ReadingPageComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,onlyContent110IvoryBlack",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(readingPageServiceInstance.setReadingPage.bind(this));
        this.appendChild(tmplReadingPage.content.cloneNode(true));
    }
}

customElements.define("app-reading-page", ReadingPageComponent);

"use strict";

const tmplScrollAspect = document.createElement("template");

tmplScrollAspect.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n\t<app-btn-modal class="d-none"></app-btn-modal>\n</div>\n`;

class ScrollAspectComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,big_black,huge_black",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(scrollAspectServiceInstance.setScrollAspect.bind(this));
        this.appendChild(tmplScrollAspect.content.cloneNode(true));
    }
}

customElements.define("app-scroll-aspect", ScrollAspectComponent);

"use strict";

const tmplStopAnimations = document.createElement("template");

tmplStopAnimations.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n</div>\n`;

class StopAnimationsComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,active",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(stopAnimationsServiceInstance.setStopAnimations.bind(this));
        this.appendChild(tmplStopAnimations.content.cloneNode(true));
    }
}

customElements.define("app-stop-animations", StopAnimationsComponent);

"use strict";

const tmplIncreaseTextSize = document.createElement("template");

tmplIncreaseTextSize.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n\t<app-btn-modal class="d-none"></app-btn-modal>\n</div>\n`;

class IncreaseTextSizeComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,110,130",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(textSizeServiceInstance.setFontSize.bind(this));
        this.appendChild(tmplIncreaseTextSize.content.cloneNode(true));
    }
}

customElements.define("app-text-size", IncreaseTextSizeComponent);

"use strict";

const tmplSpacingText = document.createElement("template");

tmplSpacingText.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n\t<app-btn-modal class="d-none"></app-btn-modal>\n</div>\n`;

class TextSpacingComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,spacingTextSmall,spacingTextBig",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(textSpacingServiceInstance.setSpacingText.bind(this));
        this.appendChild(tmplSpacingText.content.cloneNode(true));
    }
}

customElements.define("app-text-spacing", TextSpacingComponent);

"use strict";

const tmplZoom = document.createElement("template");

tmplZoom.innerHTML = `\n<div class="d-flex align-items-center gap-2 h-100">\n\t<app-btn-setting></app-btn-setting>\n\t<app-btn-modal class="d-none"></app-btn-modal>\n</div>\n`;

class ZoomComponent extends AbstractSetting {
    activesValues={
        values: "noModifications,130,200",
        valueSelected: 0
    };
    constructor() {
        super();
        this.setCallback(zoomServiceInstance.setZoom.bind(this));
        this.appendChild(tmplZoom.content.cloneNode(true));
    }
}

customElements.define("app-zoom", ZoomComponent);

"use strict";

const btnModalLayout = document.createElement("template");

btnModalLayout.innerHTML = `\n\t<button type="button" class="btn btn-primary pe-4" data-i18n="moreChoice">\n\t</button>`;

class BtnModalComponent extends HTMLElement {
    static observedAttributes=[ "data-name", "data-disabled" ];
    modalBtn=null;
    settingName=null;
    indexValue=null;
    disabled=false;
    handler;
    constructor() {
        super();
        this.disabled = this.dataset?.disabled === "true" || this.disabled;
        this.appendChild(btnModalLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.modalBtn = this.querySelector("button");
        this.modalBtn?.addEventListener("click", this.handler);
        this.modalBtn.disabled = this.disabled;
    }
    disconnectedCallback() {
        this.modalBtn?.removeEventListener("click", this.handler);
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if ("data-name" === name) {
            this.settingName = newValue;
        }
    }
    setA11yName=label => {
        let span = document.createElement("span");
        span.classList.add("visually-hidden");
        span.innerText = label;
        this.modalBtn?.appendChild(span);
        this.modalBtn.setAttribute("title", label);
    };
    createHandler=() => event => {
        if (event.type === "click") {
            switch (event.currentTarget) {
              case this.modalBtn:
                let clickEvent = new CustomEvent("changeRoute", {
                    bubbles: true,
                    detail: {
                        route: PAGE_EDIT_SETTING,
                        setting: this.settingName
                    }
                });
                this.modalBtn?.dispatchEvent(clickEvent);
                break;
            }
        }
    };
}

customElements.define("app-btn-modal", BtnModalComponent);

"use strict";

const btnSettingLayout = document.createElement("template");

btnSettingLayout.innerHTML = `\n\t<button type="button" class="sc-btn-setting btn btn-primary border-0 flex-column align-items-start justify-content-between w-100 h-100 px-2 position-relative overflow-hidden">\n\t\t<span class="d-flex align-items-start gap-1">\n\t\t\t<app-icon data-size="1.5em"></app-icon>\n\t\t\t<span class="sc-btn-setting__name text-start lh-base"></span>\n\t\t</span>\n\t\t<span class="sc-btn-setting__values d-flex gap-1 align-items-center justify-content-center mt-2 mb-0 w-100"></span>\n\t\t<span class="sc-btn-setting__selected-value btn btn-primary border-0 position-absolute d-none w-100 h-100"></span>\n\t\t<span class="sc-btn-setting__label visually-hidden"></span>\n\t</button>\n\t<div class="tooltip bs-tooltip-top sc-btn-setting__tooltip d-none mt-2" role="tooltip">\n\t\t<div class="tooltip-inner text-bg-secondary fw-normal">\n\t\t\t<p class="sc-btn-setting__tooltip-instruction mb-2"></p>\n\t\t\t<p class="sc-btn-setting__tooltip-value"></p>\n  \t</div>\n\t</div>\n`;

class BtnSettingComponent extends HTMLElement {
    static observedAttributes=[ "data-values", "data-active-value", "data-name", "data-disabled" ];
    settingBtn=null;
    btnContentSlots=null;
    btnLabel=null;
    index=0;
    value;
    name;
    slot="";
    separator=",";
    settingsList=[];
    disabled=false;
    tooltip=null;
    selectedValue=null;
    timeoutTooltip;
    timeoutSelectedValue;
    handler;
    constructor() {
        super();
        this.disabled = this.dataset?.disabled === "true" || this.disabled;
        this.appendChild(btnSettingLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.settingBtn = this.querySelector("button");
        this.tooltip = this.querySelector(".tooltip");
        this.selectedValue = this.querySelector(".sc-btn-setting__selected-value");
        this.btnContentSlots = this.querySelector(".sc-btn-setting__values");
        this.btnLabel = this.querySelector(".sc-btn-setting__label");
        this.settingBtn.addEventListener("click", this.handler);
        this.settingBtn.addEventListener("focusin", this.handler);
        this.settingBtn.addEventListener("focusout", this.handler);
        this.settingBtn.addEventListener("mouseover", this.handler);
        this.settingBtn.addEventListener("mouseout", this.handler);
        this.setDisabledState();
    }
    disconnectedCallback() {
        this.settingBtn?.removeEventListener("click", this.handler);
        this.settingBtn?.removeEventListener("focusin", this.handler);
        this.settingBtn?.removeEventListener("focusout", this.handler);
        this.settingBtn?.removeEventListener("mouseover", this.handler);
        this.settingBtn?.removeEventListener("mouseout", this.handler);
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if ("data-values" === name) {
            this.settingsList = newValue.split(this.separator);
        }
        if ("data-active-value" === name) {
            this.setIndex(Number(newValue));
        }
        if ("data-name" === name) {
            const settingName = stringServiceInstance.normalizeSettingCamelCase(newValue);
            this.name = settingName;
            const buttonName = this.querySelector(".sc-btn-setting__name");
            const tooltipInstruction = this.querySelector(".sc-btn-setting__tooltip-instruction");
            const icon = this.querySelector("app-icon");
            buttonName.innerText = i18nServiceInstance.getMessage(`setting_${this.name}`);
            tooltipInstruction.innerText = i18nServiceInstance.getMessage(`setting_${this.name}_instruction`);
            icon?.setAttribute("data-name", this.name);
            this.setTitle();
        }
        if ("data-disabled" === name) {
            this.disabled = newValue === "true";
            this.setDisabledState();
        }
    }
    getValueLabel=value => {
        if (value?.includes("_")) {
            let arrayValues = [];
            value.split("_").forEach((item => {
                const value = i18nServiceInstance.getMessage(item);
                if (value) arrayValues.push(value);
            }));
            return i18nServiceInstance.getMessage(`${this.name}_values`, arrayValues);
        } else {
            return i18nServiceInstance.getMessage(`${this.name}_${value}`);
        }
    };
    setTitle=() => {
        const settingsNumber = this.settingsList.length;
        if (settingsNumber > 0 && this.value) {
            const currentValueLabel = this.getValueLabel(this.value);
            const nextValueIndex = settingsNumber === this.index + 1 ? 0 : this.index + 1;
            const nextValueLabel = this.getValueLabel(this.settingsList[nextValueIndex]);
            let content = "";
            if (currentValueLabel === "active") {
                content = i18nServiceInstance.getMessage("multiclicToggleOn");
            } else if (nextValueLabel === "active") {
                content = i18nServiceInstance.getMessage("multiclicToggleOff");
            } else {
                const currentIndex = this.index + 1;
                content = i18nServiceInstance.getMessage("multiclic", [ currentValueLabel, String(currentIndex), String(settingsNumber), nextValueLabel, String(nextValueIndex + 1) ]);
            }
            const labelParts = content.split(" — ");
            const tooltipValue = this.querySelector(".sc-btn-setting__tooltip-value");
            tooltipValue.innerHTML = labelParts && labelParts.length > 1 ? `<span class="fw-bold">${labelParts[0]}</span>` : content;
            this.btnLabel.innerHTML = content;
        }
    };
    setIndex=index => {
        if (index?.toString()) {
            this.index = index;
        } else {
            let i = this.index + 1;
            this.index = i >= this.settingsList.length ? 0 : i;
            if (!this.settingsList[this.index]) {
                let i = this.index + 1;
                this.index = i >= this.settingsList.length ? 0 : i;
            }
        }
        if (this.index === 0) {
            this.settingBtn?.classList.add("sc-btn-setting--default");
        } else {
            this.settingBtn?.classList.remove("sc-btn-setting--default");
        }
        this.calculateList();
    };
    setDisabledState=() => {
        if (this.settingBtn) {
            this.settingBtn.disabled = this.disabled;
        }
    };
    calculateList=() => {
        this.slot = "";
        this.settingsList.forEach(((value, index) => {
            if (value) {
                let point = '<span class="sc-btn-setting__value rounded-circle"></span>';
                if (index === this.index) {
                    point = '<span class="sc-btn-setting__value sc-btn-setting__current-value rounded-circle"></span>';
                    this.value = value;
                }
                this.slot = `${this.slot}${point}`;
            }
        }));
        this.btnContentSlots.innerHTML = this.slot;
        this.setTitle();
    };
    showTooltip=() => {
        this.hideTooltip();
        this.timeoutTooltip = setTimeout((() => {
            this.tooltip?.classList.remove("d-none");
            this.settingBtn.classList.add("sc-btn-setting--show-tooltip");
        }), 3e3);
    };
    hideTooltip=() => {
        clearTimeout(this.timeoutTooltip);
        this.tooltip?.classList.add("d-none");
        this.settingBtn.classList.remove("sc-btn-setting--show-tooltip");
    };
    showSelectedValue=() => {
        this.selectedValue.innerText = this.getValueLabel(this.value);
        clearTimeout(this.timeoutSelectedValue);
        this.selectedValue?.classList.remove("d-none");
        this.timeoutSelectedValue = setTimeout((() => {
            this.selectedValue?.classList.add("d-none");
        }), 3e3);
    };
    showNewValueAdded=label => {
        const prefix = i18nServiceInstance.getMessage("newCustomValueAdded");
        this.selectedValue.innerText = `${prefix} ${label}`;
        this.selectedValue.classList.add("sc-btn-setting__selected-value--new-value");
        clearTimeout(this.timeoutSelectedValue);
        this.selectedValue?.classList.remove("d-none");
        this.timeoutSelectedValue = setTimeout((() => {
            this.selectedValue?.classList.add("d-none");
            this.selectedValue.classList.remove("sc-btn-setting__selected-value--new-value");
        }), 3e3);
    };
    createHandler=() => event => {
        switch (event.type) {
          case "click":
            this.setIndex();
            this.showSelectedValue();
            let clickEvent = new CustomEvent("changeSettingEvent", {
                bubbles: true,
                detail: {
                    value: this.value,
                    index: this.index
                }
            });
            this.settingBtn?.dispatchEvent(clickEvent);
            setTimeout((() => {
                this.settingBtn?.focus();
            }), 300);
            break;

          case "focusin":
          case "mouseover":
            this.showTooltip();
            break;

          case "focusout":
          case "mouseout":
            this.hideTooltip();
            break;
        }
    };
}

customElements.define("app-btn-setting", BtnSettingComponent);

"use strict";

const headerLayout = document.createElement("template");

headerLayout.innerHTML = `\n\t<header class="d-flex justify-content-between bg-secondary px-3 py-2">\n\t\t<div class="d-flex align-items-center">\n\t\t\t<button id="prev-toolbar" type="button" class="btn btn-icon btn-inverse btn-secondary">\n\t\t\t\t<span class="visually-hidden"></span>\n\t\t\t\t<app-icon data-name="Form_Chevron_left"></app-icon>\n\t\t\t\t<app-icon id="mode-icon"></app-icon>\n\t\t\t</button>\n\n\t\t\t<span id="page-block-title" class="d-flex gap-1 align-items-center fs-6 fw-bold text-white ms-2">\n\t\t\t\t<app-icon id="page-icon" data-name="Settings"></app-icon>\n\t\t\t\t<span id="page-title"></span>\n\t\t\t</span>\n\n\t\t\t<h1 id="app-title" class="d-flex gap-1 align-items-center fs-3 fw-bold text-white m-0">\n\t\t\t\t<app-icon data-name="Accessibility"></app-icon>\n\t\t\t\t<span data-i18n="mainTitle"></span>\n\t\t\t\t<span class="text-primary">+</span>\n\t\t\t</h1>\n\t\t</div>\n\t\t<button id="close-toolbar" type="button" class="btn btn-icon btn-inverse btn-primary" data-i18n-title="close">\n\t\t\t\t<span class="visually-hidden" data-i18n="close"></span>\n\t\t\t\t<app-icon data-name="Reduire_C+"></app-icon>\n\t\t</button>\n\t</header>\n`;

class HeaderComponent extends HTMLElement {
    static observedAttributes=[ "data-display", "data-page-title", "data-page-icon", "data-prev-btn" ];
    closeBtn=null;
    prevBtn=null;
    appTitle=null;
    pageBlockTitle=null;
    pageTitle=null;
    modeIcon=null;
    pageIcon=null;
    display="primary";
    handler;
    constructor() {
        super();
        this.appendChild(headerLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.closeBtn = this.querySelector("#close-toolbar");
        this.prevBtn = this.querySelector("#prev-toolbar");
        this.appTitle = this.querySelector("#app-title");
        this.pageBlockTitle = this.querySelector("#page-block-title");
        this.pageTitle = this.querySelector("#page-title");
        this.modeIcon = this.querySelector("#mode-icon");
        this.pageIcon = this.querySelector("#page-icon");
        this.displayMode(this.display);
        this.closeBtn.addEventListener("click", this.handler);
        this.prevBtn?.addEventListener("click", this.handler);
    }
    disconnectedCallback() {
        this.closeBtn?.removeEventListener("click", this.handler);
        this.prevBtn?.removeEventListener("click", this.handler);
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if ("data-display" === name) {
            this.displayMode(newValue);
        }
        if ("data-page-title" === name && newValue) {
            this.pageTitle.innerText = i18nServiceInstance.getMessage(newValue);
        }
        if ("data-page-icon" === name) {
            newValue.length === 0 ? this.pageIcon.classList.add("d-none") : this.pageIcon?.setAttribute("data-name", newValue);
        }
        if ("data-prev-btn" === name && newValue) {
            localStorageServiceInstance.getItem("selectedModeName").then((selectedMode => {
                if (!selectedMode) {
                    this.prevBtn.classList.add("d-none");
                    this.pageBlockTitle.classList.remove("ms-2");
                } else {
                    this.prevBtn.title = i18nServiceInstance.getMessage(newValue);
                    this.prevBtn.querySelector("span").innerText = i18nServiceInstance.getMessage(newValue);
                    this.prevBtn.classList.remove("d-none");
                    this.pageBlockTitle.classList.add("ms-2");
                    this.modeIcon?.setAttribute("data-name", `${selectedMode}_border`);
                }
            }));
        }
    }
    displayMode=mode => {
        this.prevBtn?.classList.toggle("d-none", mode === "primary");
        this.pageBlockTitle?.classList.toggle("d-none", mode === "primary");
        this.appTitle?.classList.toggle("d-none", mode === "secondary");
    };
    createHandler=() => event => {
        if (event.type === "click") {
            switch (event.currentTarget) {
              case this.closeBtn:
                this.closeButtonEvent();
                break;

              case this.prevBtn:
                this.prevButtonEvent();
                break;
            }
        }
    };
    closeButtonEvent=() => {
        let clickCloseEvent = new CustomEvent("closeEvent", {
            bubbles: true
        });
        this.closeBtn?.dispatchEvent(clickCloseEvent);
    };
    prevButtonEvent=() => {
        let clickEvent = new CustomEvent("changeRoute", {
            bubbles: true,
            detail: {
                route: routeServiceInstance.historyRoute[routeServiceInstance.historyRoute.length - 1]
            }
        });
        this.prevBtn?.dispatchEvent(clickEvent);
    };
}

customElements.define("app-header", HeaderComponent);

"use strict";

const iconLayout = document.createElement("template");

iconLayout.innerHTML = `<svg fill="currentColor" aria-hidden="true" focusable="false"><use/></svg>`;

class IconComponent extends HTMLElement {
    static observedAttributes=[ "data-name" ];
    sprite="";
    icon="";
    size="1.5em";
    constructor() {
        super();
        this.appendChild(iconLayout.content.cloneNode(true));
    }
    connectedCallback() {
        this.sprite = iconsServiceInstance.path;
        this.icon = this.dataset?.name || this.icon;
        this.size = this.dataset?.size || this.size;
        let svg = this.querySelector("svg");
        svg?.setAttribute("width", this.size);
        svg?.setAttribute("height", this.size);
        let use = this.querySelector("use");
        use?.setAttribute("href", `${this.sprite}#ic_${this.icon}`);
    }
    attributeChangedCallback(name, oldValue, newValue) {
        let use = this.querySelector("use");
        if ("data-name" === name && newValue) {
            use?.setAttribute("href", `${this.sprite}#ic_${newValue}`);
        }
    }
}

customElements.define("app-icon", IconComponent);

"use strict";

const colorPickerLayout = document.createElement("template");

colorPickerLayout.innerHTML = `\n<div class="${PREFIX}color-picker-card card border-black">\n\t<div class="${PREFIX}color-picker-header card-header d-flex align-items-center gap-2">\n\t\t<button type="button" class="${PREFIX}color-picker-back align-self-stretch d-inline-flex align-items-center gap-1 border-0 border-end rounded-0 text-reset px-2">\n\t\t\t<span class="d-inline-flex" aria-hidden="true">\n\t\t\t\t<app-icon data-name="Form_Chevron_left" data-size="1em"></app-icon>\n\t\t\t</span>\n\t\t\t<app-icon class="${PREFIX}color-picker-mode-icon d-none" data-size="1.25em"></app-icon>\n\t\t</button>\n\t\t<span class="${PREFIX}color-picker-title fs-7"></span>\n\t</div>\n\t<div class="${PREFIX}color-picker-grid d-grid gap-2 p-2" role="group"></div>\n</div>\n`;

class ColorPickerComponent extends HTMLElement {
    static observedAttributes=[ "data-palette", "data-label", "data-value" ];
    card=null;
    header=null;
    titleEl=null;
    modeIcon=null;
    backBtn=null;
    grid=null;
    colors=[];
    usedColors=new Set;
    selected=null;
    skipRender=false;
    handler;
    constructor() {
        super();
        this.appendChild(colorPickerLayout.content.cloneNode(true));
        this.card = this.querySelector(`.${PREFIX}color-picker-card`);
        this.header = this.querySelector(`.${PREFIX}color-picker-header`);
        this.titleEl = this.querySelector(`.${PREFIX}color-picker-title`);
        this.modeIcon = this.querySelector(`.${PREFIX}color-picker-mode-icon`);
        this.backBtn = this.querySelector(`.${PREFIX}color-picker-back`);
        this.grid = this.querySelector(`.${PREFIX}color-picker-grid`);
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.backBtn?.addEventListener("click", this.handler);
        this.grid?.addEventListener("click", this.handler);
        this.grid?.addEventListener("keydown", this.handler);
        this.backBtn?.setAttribute("aria-label", i18nServiceInstance.getMessage("colorPicker_back"));
        this.render();
    }
    disconnectedCallback() {
        this.backBtn?.removeEventListener("click", this.handler);
        this.grid?.removeEventListener("click", this.handler);
        this.grid?.removeEventListener("keydown", this.handler);
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue === newValue || this.skipRender) {
            return;
        }
        this.render();
    }
    getPalette=() => this.colors;
    getValue=() => this.selected;
    setPalette=colors => {
        this.colors = Array.isArray(colors) ? colors : [];
        this.render();
    };
    setUsedColors=colors => {
        this.usedColors = new Set((colors ?? []).map(this.normalizeColor).filter(Boolean));
        this.render();
    };
    focusSelectedSwatch=() => {
        (this.grid?.querySelector('button[tabindex="0"]'))?.focus();
    };
    isDark=() => this.dataset.palette === "dark";
    normalizeColor=color => (color || "").trim().toLowerCase();
    getSwatches=() => Array.from(this.grid?.querySelectorAll(`.${PREFIX}color-picker-swatch`) ?? []);
    render=() => {
        if (!this.card) {
            return;
        }
        const dark = this.isDark();
        this.card.classList.toggle("bg-black", dark);
        this.header?.classList.toggle("bg-white", dark);
        this.header?.classList.toggle("text-dark", dark);
        const label = this.dataset.label || "";
        if (this.titleEl) {
            this.titleEl.textContent = label;
        }
        this.grid?.setAttribute("aria-label", label);
        const value = this.normalizeColor(this.dataset.value);
        this.selected = this.colors.some((color => this.normalizeColor(color) === value)) ? value : null;
        this.renderModeIcon();
        this.renderSwatches();
    };
    renderModeIcon=() => {
        if (!this.modeIcon) {
            return;
        }
        localStorageServiceInstance.getItem("selectedModeName").then((selectedMode => {
            if (!selectedMode) {
                this.modeIcon?.classList.add("d-none");
            } else {
                this.modeIcon?.classList.remove("d-none");
                this.modeIcon?.setAttribute("data-name", `${selectedMode}_border`);
            }
        }));
    };
    renderSwatches=() => {
        if (!this.grid) {
            return;
        }
        this.grid.innerHTML = "";
        this.colors.forEach((color => {
            const hex = this.normalizeColor(color);
            const used = this.usedColors.has(hex);
            const swatch = document.createElement("button");
            swatch.type = "button";
            swatch.classList.add(`${PREFIX}color-picker-swatch`, "border", "p-0");
            swatch.classList.toggle(`${PREFIX}color-picker-swatch-used`, used);
            swatch.dataset.color = hex;
            swatch.style.backgroundColor = hex;
            swatch.innerHTML = `<app-icon class="${PREFIX}color-picker-tick" data-name="tick" data-size="100%"></app-icon><span class="visually-hidden"></span>`;
            swatch.querySelector(".visually-hidden").textContent = i18nServiceInstance.getMessage(used ? "colorPicker_swatchUsed" : "colorPicker_swatch", [ hex ]);
            this.grid.appendChild(swatch);
        }));
        this.updateSelection();
    };
    updateSelection=focused => {
        const swatches = this.getSwatches();
        const tabbable = focused ?? swatches.find((swatch => swatch.dataset.color === this.selected)) ?? swatches[0];
        swatches.forEach((swatch => {
            swatch.setAttribute("aria-pressed", String(swatch.dataset.color === this.selected));
            swatch.tabIndex = swatch === tabbable ? 0 : -1;
        }));
    };
    toggle=swatch => {
        const color = swatch.dataset.color;
        this.selected = this.selected === color ? null : color;
        this.skipRender = true;
        this.dataset.value = this.selected ?? "";
        this.skipRender = false;
        this.updateSelection(swatch);
    };
    moveFocus=(current, key) => {
        const swatches = this.getSwatches();
        const index = swatches.indexOf(current);
        if (index < 0) {
            return;
        }
        const columns = Math.max(1, getComputedStyle(this.grid).gridTemplateColumns.split(" ").length);
        let next = index;
        switch (key) {
          case "ArrowRight":
            next = index + 1;
            break;

          case "ArrowLeft":
            next = index - 1;
            break;

          case "ArrowDown":
            next = index + columns;
            break;

          case "ArrowUp":
            next = index - columns;
            break;

          case "Home":
            next = 0;
            break;

          case "End":
            next = swatches.length - 1;
            break;
        }
        const target = swatches[Math.min(Math.max(next, 0), swatches.length - 1)];
        swatches.forEach((swatch => swatch.tabIndex = swatch === target ? 0 : -1));
        target.focus();
    };
    createHandler=() => event => {
        if (event.currentTarget === this.backBtn) {
            this.dispatchEvent(new CustomEvent("colorPickerBack", {
                bubbles: true,
                composed: true,
                detail: {}
            }));
            return;
        }
        const swatch = event.target?.closest?.(`.${PREFIX}color-picker-swatch`);
        if (!swatch) {
            return;
        }
        switch (event.type) {
          case "click":
            this.toggle(swatch);
            break;

          case "keydown":
            if ([ "ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End" ].includes(event.key)) {
                event.preventDefault();
                this.moveFocus(swatch, event.key);
            }
            break;
        }
    };
}

customElements.define("app-color-picker", ColorPickerComponent);

"use strict";

const phonemePickerLayout = document.createElement("template");

phonemePickerLayout.innerHTML = `\n<div class="${PREFIX}color-picker-card ${PREFIX}phoneme-picker-card card border-black">\n\t<div class="${PREFIX}color-picker-header card-header d-flex align-items-center gap-2">\n\t\t<button type="button" class="${PREFIX}color-picker-back ${PREFIX}phoneme-picker-back align-self-stretch d-inline-flex align-items-center border-0 border-end rounded-0 text-reset px-2">\n\t\t\t<span class="d-inline-flex" aria-hidden="true">\n\t\t\t\t<app-icon data-name="Form_Chevron_left" data-size="1em"></app-icon>\n\t\t\t</span>\n\t\t</button>\n\t\t<span class="${PREFIX}phoneme-picker-title fs-7"></span>\n\t</div>\n\t<ul class="${PREFIX}phoneme-picker-list list-unstyled m-0 p-1"></ul>\n</div>\n`;

class PhonemePickerComponent extends HTMLElement {
    static observedAttributes=[ "data-palette" ];
    card=null;
    header=null;
    titleEl=null;
    backBtn=null;
    list=null;
    items=[];
    handler;
    constructor() {
        super();
        this.appendChild(phonemePickerLayout.content.cloneNode(true));
        this.card = this.querySelector(`.${PREFIX}phoneme-picker-card`);
        this.header = this.querySelector(`.${PREFIX}color-picker-header`);
        this.titleEl = this.querySelector(`.${PREFIX}phoneme-picker-title`);
        this.backBtn = this.querySelector(`.${PREFIX}phoneme-picker-back`);
        this.list = this.querySelector(`.${PREFIX}phoneme-picker-list`);
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.backBtn?.addEventListener("click", this.handler);
        this.list?.addEventListener("click", this.handler);
        this.list?.addEventListener("keydown", this.handler);
        const title = i18nServiceInstance.getMessage("phonemePicker_title");
        if (this.titleEl) {
            this.titleEl.textContent = title;
        }
        this.list?.setAttribute("aria-label", title);
        this.backBtn?.setAttribute("aria-label", i18nServiceInstance.getMessage("phonemePicker_back"));
        this.render();
    }
    disconnectedCallback() {
        this.backBtn?.removeEventListener("click", this.handler);
        this.list?.removeEventListener("click", this.handler);
        this.list?.removeEventListener("keydown", this.handler);
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue !== newValue) {
            this.render();
        }
    }
    setPhonemes=items => {
        this.items = Array.isArray(items) ? items : [];
        this.renderList();
    };
    focusFirstAvailable=() => {
        this.getOptions()[0]?.focus();
    };
    getOptions=() => Array.from(this.list?.querySelectorAll(`.${PREFIX}phoneme-picker-option`) ?? []);
    formatExample=rule => colorReadServiceInstance.getRuleExample(rule);
    render=() => {
        const dark = this.dataset.palette === "dark";
        this.card?.classList.toggle("bg-black", dark);
        this.card?.classList.toggle("text-white", dark);
        this.header?.classList.toggle("bg-white", dark);
        this.header?.classList.toggle("text-dark", dark);
    };
    renderList=() => {
        if (!this.list) {
            return;
        }
        this.list.innerHTML = "";
        this.items.forEach(((rule, index) => {
            const phonetics = rule.phonetics || "∅";
            const example = this.formatExample(rule);
            const li = document.createElement("li");
            const option = document.createElement("button");
            option.type = "button";
            option.classList.add(`${PREFIX}phoneme-picker-option`, "d-flex", "align-items-center", "justify-content-between", "gap-2", "w-100", "border-0", "text-reset", "text-start", "px-2", "py-1", "fs-7");
            option.dataset.index = String(index);
            const phoneticsEl = document.createElement("span");
            phoneticsEl.classList.add(`${PREFIX}phoneme-picker-phonetics`, "fw-bold");
            phoneticsEl.textContent = phonetics;
            phoneticsEl.setAttribute("aria-hidden", "true");
            const exampleEl = document.createElement("span");
            exampleEl.classList.add(`${PREFIX}phoneme-picker-example`, "text-end");
            exampleEl.textContent = example;
            exampleEl.setAttribute("aria-hidden", "true");
            const label = document.createElement("span");
            label.classList.add("visually-hidden");
            label.textContent = i18nServiceInstance.getMessage("phonemePicker_option", [ phonetics, example ]);
            option.append(phoneticsEl, exampleEl, label);
            li.appendChild(option);
            this.list.appendChild(li);
        }));
    };
    moveFocus=(current, key) => {
        const options = this.getOptions();
        if (options.length === 0) {
            return;
        }
        const index = options.indexOf(current);
        let next;
        switch (key) {
          case "ArrowDown":
            next = (index + 1) % options.length;
            break;

          case "ArrowUp":
            next = (index - 1 + options.length) % options.length;
            break;

          case "Home":
            next = 0;
            break;

          case "End":
            next = options.length - 1;
            break;

          default:
            return;
        }
        options[next].focus();
    };
    createHandler=() => event => {
        switch (event.type) {
          case "click":
            {
                if (event.currentTarget === this.backBtn) {
                    this.dispatchEvent(new CustomEvent("phonemePickerBack", {
                        bubbles: true,
                        composed: true,
                        detail: {}
                    }));
                    return;
                }
                const option = event.target.closest(`.${PREFIX}phoneme-picker-option`);
                if (!option) {
                    return;
                }
                const rule = this.items[Number(option.dataset.index)];
                if (!rule) {
                    return;
                }
                this.dispatchEvent(new CustomEvent("phonemePickerSelect", {
                    bubbles: true,
                    composed: true,
                    detail: {
                        rule: structuredClone(rule)
                    }
                }));
                break;
            }

          case "keydown":
            if ([ "ArrowDown", "ArrowUp", "Home", "End" ].includes(event.key)) {
                event.preventDefault();
                this.moveFocus(event.target, event.key);
            }
            break;
        }
    };
}

customElements.define("app-phoneme-picker", PhonemePickerComponent);

"use strict";

const colorProfileRuleLayout = document.createElement("template");

colorProfileRuleLayout.innerHTML = `\n<button\n\ttype="button"\n\tclass="${PREFIX}color-read-profile-rule-card btn btn-outline-secondary card border-black flex-row align-items-center justify-content-between w-100 text-start py-0 pe-0 ps-2"\n\taria-haspopup="dialog"\n\taria-expanded="false"\n>\n\t<span class="d-flex flex-column w-75 fs-7">\n\t\t<span class="${PREFIX}color-read-profile-rule-action visually-hidden"></span>\n\t\t<span class="${PREFIX}color-read-profile-rule-phonetics"></span>\n\t\t<span class="${PREFIX}color-read-profile-rule-example"></span>\n\t\t<span class="${PREFIX}color-read-profile-rule-state visually-hidden"></span>\n\t</span>\n\t<span\n\t\tclass="${PREFIX}color-read-profile-rule-swatch d-block flex-shrink-0"\n\t\taria-hidden="true"\n\t></span>\n</button>\n`;

class ColorProfileRuleComponent extends HTMLElement {
    static observedAttributes=[ "data-rule", "data-background" ];
    rule;
    handler;
    cardBtn=null;
    swatch=null;
    constructor() {
        super();
        this.appendChild(colorProfileRuleLayout.content.cloneNode(true));
        this.cardBtn = this.querySelector(`.${PREFIX}color-read-profile-rule-card`);
        this.swatch = this.querySelector(`.${PREFIX}color-read-profile-rule-swatch`);
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.cardBtn?.addEventListener("click", this.handler);
    }
    disconnectedCallback() {
        this.cardBtn?.removeEventListener("click", this.handler);
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if (name === "data-rule" && newValue) {
            this.rule = JSON.parse(newValue);
        }
        this.renderRule();
    }
    setColor=color => {
        if (!this.rule) {
            return;
        }
        this.rule.color = color || "";
        this.setAttribute("data-rule", JSON.stringify(this.rule));
    };
    setPickerExpanded=expanded => {
        this.cardBtn?.setAttribute("aria-expanded", String(expanded));
    };
    focusCard=() => {
        this.cardBtn?.focus();
    };
    renderRule=() => {
        this.cardBtn?.classList.toggle("btn-inverse", this.dataset.background === "black");
        const phoneticEl = this.querySelector(`.${PREFIX}color-read-profile-rule-phonetics`);
        const exampleEl = this.querySelector(`.${PREFIX}color-read-profile-rule-example`);
        this.querySelector(`.${PREFIX}color-read-profile-rule-action`).textContent = i18nServiceInstance.getMessage("colorProfileRule_edit");
        phoneticEl.textContent = this.rule.phonetics || "∅";
        exampleEl.textContent = colorReadServiceInstance.getRuleExample(this.rule);
        this.querySelector(`.${PREFIX}color-read-profile-rule-state`).textContent = i18nServiceInstance.getMessage(this.rule.color ? "colorProfileRule_colored" : "colorProfileRule_noColor");
        phoneticEl.style.color = this.rule.color;
        exampleEl.style.color = this.rule.color;
        if (this.swatch) {
            this.swatch.style.backgroundColor = this.rule.color;
            this.swatch.classList.toggle(`${PREFIX}color-read-profile-rule-swatch-empty`, !this.rule.color);
        }
    };
    createHandler=() => event => {
        switch (event.type) {
          case "click":
            event.preventDefault();
            this.dispatchEvent(new CustomEvent("colorRuleClick", {
                bubbles: true,
                composed: true,
                detail: {
                    rule: this.rule,
                    ruleKey: colorReadServiceInstance.getRuleKey(this.rule)
                }
            }));
            break;
        }
    };
}

customElements.define("app-color-profile-rule", ColorProfileRuleComponent);

"use strict";

const colorProfileLayout = document.createElement("template");

colorProfileLayout.innerHTML = `\n\t<section class="text-start position-relative">\n\t\t<div class="accordion">\n\t\t\t<div class="accordion-item">\n\t\t\t\t<h4 class="accordion-header m-0">\n\t\t\t\t\t<button\n\t\t\t\t\t\ttype="button"\n\t\t\t\t\t\tclass="${PREFIX}color-profile-accordion-btn accordion-button fs-6 px-2"\n\t\t\t\t\t\taria-expanded="true"\n\t\t\t\t\t\taria-controls="${PREFIX}color-profile-default-panel"\n\t\t\t\t\t\tdata-i18n="colorProfile_defaultSubtitle"\n\t\t\t\t\t></button>\n\t\t\t\t</h4>\n\t\t\t\t<div id="${PREFIX}color-profile-default-panel" class="accordion-collapse collapse show">\n\t\t\t\t\t<div class="accordion-body px-2 py-2">\n\t\t\t\t\t\t<div class="${PREFIX}color-profile-default-rules d-flex flex-column gap-2"></div>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t</div>\n\t\t\t<div class="accordion-item">\n\t\t\t\t<h4 class="accordion-header m-0">\n\t\t\t\t\t<button\n\t\t\t\t\t\ttype="button"\n\t\t\t\t\t\tclass="${PREFIX}color-profile-accordion-btn accordion-button collapsed fs-6 px-2"\n\t\t\t\t\t\taria-expanded="false"\n\t\t\t\t\t\taria-controls="${PREFIX}color-profile-other-panel"\n\t\t\t\t\t\tdata-i18n="colorProfile_otherSubtitle"\n\t\t\t\t\t></button>\n\t\t\t\t</h4>\n\t\t\t\t<div id="${PREFIX}color-profile-other-panel" class="accordion-collapse collapse">\n\t\t\t\t\t<div class="accordion-body px-2 py-2">\n\t\t\t\t\t\t<div class="${PREFIX}color-profile-other-rules d-flex flex-column gap-2"></div>\n\t\t\t\t\t\t<button\n\t\t\t\t\t\t\ttype="button"\n\t\t\t\t\t\t\tclass="${PREFIX}color-profile-add btn btn-primary w-100 mt-2"\n\t\t\t\t\t\t\taria-haspopup="dialog"\n\t\t\t\t\t\t\taria-expanded="false"\n\t\t\t\t\t\t>\n\t\t\t\t\t\t\t<span class="d-inline-flex me-1" aria-hidden="true">\n\t\t\t\t\t\t\t\t<app-icon data-name="Plus_small" data-size="1.5em"></app-icon>\n\t\t\t\t\t\t\t</span>\n\t\t\t\t\t\t\t<span class="${PREFIX}color-profile-add-label"></span>\n\t\t\t\t\t\t</button>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t</div>\n\t\t</div>\n\t\t<app-color-picker class="sc-color-picker d-none"></app-color-picker>\n\t\t<app-phoneme-picker class="sc-color-picker d-none"></app-phoneme-picker>\n\t</section>\n`;

class ColorProfileComponent extends HTMLElement {
    static observedAttributes=[ "data-profile", "data-background", "data-profile-key" ];
    handler;
    picker=null;
    phonemePicker=null;
    addBtn=null;
    accordionBtns=[];
    defaultRulesList=null;
    otherRulesList=null;
    activeRule=null;
    activeRuleKey=null;
    pendingRule=null;
    constructor() {
        super();
        this.appendChild(colorProfileLayout.content.cloneNode(true));
        this.picker = this.querySelector("app-color-picker");
        this.phonemePicker = this.querySelector("app-phoneme-picker");
        this.addBtn = this.querySelector(`.${PREFIX}color-profile-add`);
        this.accordionBtns = Array.from(this.querySelectorAll(`.${PREFIX}color-profile-accordion-btn`));
        this.defaultRulesList = this.querySelector(`.${PREFIX}color-profile-default-rules`);
        this.otherRulesList = this.querySelector(`.${PREFIX}color-profile-other-rules`);
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.addEventListener("colorRuleClick", this.handler);
        this.addEventListener("colorPickerBack", this.handler);
        this.addEventListener("phonemePickerSelect", this.handler);
        this.addEventListener("phonemePickerBack", this.handler);
        this.addEventListener("keydown", this.handler);
        this.addBtn?.addEventListener("click", this.handler);
        this.accordionBtns.forEach((btn => btn.addEventListener("click", this.handler)));
        document.addEventListener("click", this.handler, true);
        this.querySelectorAll("[data-i18n]").forEach((element => {
            element.textContent = i18nServiceInstance.getMessage(element.dataset.i18n);
        }));
        const addLabel = this.querySelector(`.${PREFIX}color-profile-add-label`);
        if (addLabel) {
            addLabel.textContent = i18nServiceInstance.getMessage("colorProfile_addPhoneme");
        }
        if (this.dataset.profile) {
            this.renderProfile(this.dataset.profile);
        }
    }
    disconnectedCallback() {
        this.removeEventListener("colorRuleClick", this.handler);
        this.removeEventListener("colorPickerBack", this.handler);
        this.removeEventListener("phonemePickerSelect", this.handler);
        this.removeEventListener("phonemePickerBack", this.handler);
        this.removeEventListener("keydown", this.handler);
        this.addBtn?.removeEventListener("click", this.handler);
        this.accordionBtns.forEach((btn => btn.removeEventListener("click", this.handler)));
        document.removeEventListener("click", this.handler, true);
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if ((name === "data-profile" || name === "data-background") && newValue && this.dataset.profile) {
            this.closePicker(false, false);
            this.closePhonemePicker(false);
            this.renderProfile(this.dataset.profile);
        }
    }
    getProfileKey=() => this.dataset.profileKey || "lightBgColor";
    renderProfile=profileJson => {
        let profile = JsonProfile.from(JSON.parse(profileJson));
        let rules = profile.process?.flatMap((step => step.format ?? [])) ?? [];
        if (this.defaultRulesList) {
            this.defaultRulesList.innerHTML = "";
        }
        if (this.otherRulesList) {
            this.otherRulesList.innerHTML = "";
        }
        rules.forEach((rule => {
            const ruleElement = new ColorProfileRuleComponent;
            ruleElement.setAttribute("data-rule", JSON.stringify(rule));
            ruleElement.setAttribute("data-background", this.dataset.background || "white");
            const isDefault = colorReadServiceInstance.isDefaultRule(this.getProfileKey(), colorReadServiceInstance.getRuleKey(rule));
            (isDefault ? this.defaultRulesList : this.otherRulesList)?.appendChild(ruleElement);
        }));
        this.resetAccordions();
        this.updateAddButton();
    };
    resetAccordions=() => {
        this.accordionBtns.forEach(((btn, index) => {
            this.setAccordionOpen(btn, index === 0);
        }));
    };
    setAccordionOpen=(btn, open) => {
        btn.classList.toggle("collapsed", !open);
        btn.setAttribute("aria-expanded", String(open));
        this.querySelector(`#${btn.getAttribute("aria-controls")}`)?.classList.toggle("show", open);
    };
    toggleAccordion=btn => {
        this.closePicker(false);
        this.closePhonemePicker(false);
        this.setAccordionOpen(btn, btn.getAttribute("aria-expanded") !== "true");
    };
    isDark=() => this.dataset.background === "black";
    updateAddButton=() => {
        if (!this.addBtn) {
            return;
        }
        this.addBtn.disabled = colorReadServiceInstance.getAvailablePhonemes(this.getProfileKey()).length === 0;
    };
    openPhonemePicker=() => {
        if (!this.phonemePicker || !this.addBtn) {
            return;
        }
        this.closePicker(false);
        this.phonemePicker.dataset.palette = this.isDark() ? "dark" : "light";
        this.phonemePicker.setPhonemes(colorReadServiceInstance.getAvailablePhonemes(this.getProfileKey()));
        this.phonemePicker.classList.remove("d-none");
        this.positionPopover(this.phonemePicker, this.addBtn);
        this.addBtn.setAttribute("aria-expanded", "true");
        this.phonemePicker.focusFirstAvailable();
    };
    closePhonemePicker=(restoreFocus = true) => {
        if (!this.phonemePicker || this.phonemePicker.classList.contains("d-none")) {
            return;
        }
        this.phonemePicker.classList.add("d-none");
        this.addBtn?.setAttribute("aria-expanded", "false");
        if (restoreFocus) {
            this.addBtn?.focus();
        }
    };
    addRule=rule => {
        const rulesContainer = this.otherRulesList;
        if (!rulesContainer || !rule) {
            return;
        }
        this.closePhonemePicker(false);
        const ruleElement = new ColorProfileRuleComponent;
        ruleElement.setAttribute("data-rule", JSON.stringify({
            ...rule,
            color: ""
        }));
        ruleElement.setAttribute("data-background", this.dataset.background || "white");
        rulesContainer.appendChild(ruleElement);
        this.pendingRule = ruleElement;
        this.openPicker(ruleElement, colorReadServiceInstance.getRuleKey(rule));
    };
    openPicker=(ruleElement, ruleKey) => {
        if (!this.picker) {
            return;
        }
        const rule = ruleElement.rule;
        if (this.activeRule === ruleElement && !this.picker.classList.contains("d-none")) {
            this.picker.focusSelectedSwatch();
            return;
        }
        if (this.activeRule && this.activeRule !== ruleElement) {
            this.closePicker(false);
        }
        this.activeRule = ruleElement;
        this.activeRuleKey = ruleKey;
        this.closePhonemePicker(false);
        this.picker.dataset.palette = this.isDark() ? "dark" : "light";
        this.picker.dataset.label = i18nServiceInstance.getMessage("colorPicker_label", [ rule.phonetics || "∅" ]);
        this.picker.dataset.value = rule.color || "";
        this.picker.setPalette(colorReadServiceInstance.getColorPalette(this.getProfileKey()));
        this.picker.setUsedColors(this.getOtherRulesColors(ruleElement));
        this.picker.classList.remove("d-none");
        this.positionPopover(this.picker, ruleElement);
        ruleElement.setPickerExpanded(true);
        this.picker.focusSelectedSwatch();
    };
    positionPopover=(popover, anchor) => {
        const section = this.querySelector("section");
        if (!popover || !section) {
            return;
        }
        const sectionBox = section.getBoundingClientRect();
        const anchorBox = anchor.getBoundingClientRect();
        const popoverBox = popover.getBoundingClientRect();
        popover.style.top = `${anchorBox.bottom - sectionBox.top + 4}px`;
        popover.style.left = `${Math.max(0, sectionBox.width - popoverBox.width)}px`;
        popover.scrollIntoView({
            block: "nearest"
        });
    };
    getOtherRulesColors=ruleElement => Array.from(this.querySelectorAll("app-color-profile-rule")).filter((element => element !== ruleElement)).map((element => element.rule?.color)).filter(Boolean);
    closePicker=(restoreFocus = true, commit = true) => {
        if (!this.picker || this.picker.classList.contains("d-none")) {
            return;
        }
        this.picker.classList.add("d-none");
        this.activeRule?.setPickerExpanded(false);
        if (commit) {
            this.applyColor(this.picker.getValue() ?? "");
        }
        if (this.pendingRule) {
            this.pendingRule.remove();
            this.pendingRule = null;
            if (restoreFocus) {
                this.addBtn?.focus();
            }
        } else if (restoreFocus) {
            this.activeRule?.focusCard();
        }
        this.activeRule = null;
        this.activeRuleKey = null;
    };
    applyColor=color => {
        const ruleElement = this.activeRule;
        const ruleKey = this.activeRuleKey;
        if (!ruleElement || !ruleKey) {
            return;
        }
        if (ruleElement === this.pendingRule) {
            if (!color) {
                return;
            }
            this.pendingRule = null;
            ruleElement.setColor(color);
            colorReadServiceInstance.setRuleColor(this.getProfileKey(), ruleKey, color).then(this.updateAddButton);
            return;
        }
        if ((ruleElement.rule?.color || "") === color) {
            return;
        }
        ruleElement.setColor(color);
        colorReadServiceInstance.setRuleColor(this.getProfileKey(), ruleKey, color);
    };
    createHandler=() => event => {
        switch (event.type) {
          case "colorRuleClick":
            this.openPicker(event.target, event.detail.ruleKey);
            break;

          case "colorPickerBack":
            this.closePicker();
            break;

          case "phonemePickerSelect":
            this.addRule(event.detail.rule);
            break;

          case "phonemePickerBack":
            this.closePhonemePicker();
            break;

          case "keydown":
            if (event.key !== "Escape") {
                return;
            }
            if (this.picker && !this.picker.classList.contains("d-none")) {
                event.stopPropagation();
                this.closePicker();
            } else if (this.phonemePicker && !this.phonemePicker.classList.contains("d-none")) {
                event.stopPropagation();
                this.closePhonemePicker();
            }
            break;

          case "click":
            if (this.accordionBtns.includes(event.currentTarget)) {
                this.toggleAccordion(event.currentTarget);
                return;
            }
            if (event.currentTarget === this.addBtn) {
                if (this.phonemePicker?.classList.contains("d-none")) {
                    this.openPhonemePicker();
                } else {
                    this.closePhonemePicker();
                }
                return;
            }
            if (!event.composedPath().includes(this)) {
                this.closePicker(false);
                this.closePhonemePicker(false);
            }
            break;
        }
    };
}

customElements.define("app-color-profile", ColorProfileComponent);

"use strict";

const selectEditValueLayout = document.createElement("template");

selectEditValueLayout.innerHTML = `\n\t<div class="d-flex flex-column" role="group">\n\t\t<div class="d-flex align-items-center justify-content-between mt-2 gap-2">\n\t\t\t<button type="button" class="btn btn-icon btn-primary">\n\t\t\t\t<span class="visually-hidden" data-i18n="prevValue"></span>\n\t\t\t\t<app-icon data-name="Form_Chevron_left"></app-icon>\n\t\t\t</button>\n\t\t\t<output></output>\n\t\t\t<button type="button" class="btn btn-icon btn-primary">\n\t\t\t\t<span class="visually-hidden" data-i18n="nextValue"></span>\n\t\t\t\t<app-icon data-name="Form_Chevron_right"></app-icon>\n\t\t\t</button>\n\t\t</div>\n\t</div>\n`;

class SelectEditValueComponent extends HTMLElement {
    static observedAttributes=[ "data-name", "data-index", "data-setting-values", "data-label" ];
    selectedValue=null;
    btnPrevValue=null;
    btnNextValue=null;
    name="";
    values=[];
    currentIndex=null;
    currentValue=null;
    handler;
    constructor() {
        super();
        this.name = this.dataset?.name || this.name;
        this.appendChild(selectEditValueLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.selectedValue = this.querySelector("output");
        this.btnPrevValue = this.querySelector("button:first-of-type");
        this.btnNextValue = this.querySelector("button:last-of-type");
        this.btnPrevValue?.addEventListener("click", this.handler);
        this.btnNextValue?.addEventListener("click", this.handler);
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if ("data-index" === name) {
            this.currentIndex = Number(newValue);
            this.moveEditValue(this.currentIndex);
        }
        if ("data-setting-values" === name) {
            this.values = newValue.split(",");
        }
        if ("data-label" === name) {
            let groupElement = this.querySelector('div[role="group"]');
            let selectLabel = document.createElement("label");
            selectLabel.innerText = i18nServiceInstance.getMessage(`${this.name}_label`);
            selectLabel.setAttribute("id", `${PREFIX}${stringServiceInstance.normalizeID(this.name)}`);
            groupElement.insertBefore(selectLabel, groupElement.firstChild);
            groupElement.setAttribute("aria-labelledby", `${PREFIX}${stringServiceInstance.normalizeID(this.name)}`);
        }
    }
    moveEditValue=index => {
        this.currentIndex = index;
        this.btnPrevValue.disabled = false;
        this.btnNextValue.disabled = false;
        if (this.currentIndex <= 0) {
            this.currentIndex = 0;
            this.btnPrevValue.disabled = true;
            this.btnNextValue.disabled = false;
        } else if (this.currentIndex >= this.values.length - 1) {
            this.currentIndex = this.values.length - 1;
            this.btnPrevValue.disabled = false;
            this.btnNextValue.disabled = true;
        }
        this.currentValue = this.values[this.currentIndex];
        if (this.currentValue?.includes("_")) {
            let arrayValues = [];
            this.currentValue.split("_").forEach((item => {
                arrayValues.push(i18nServiceInstance.getMessage(item));
            }));
            this.selectedValue.innerText = i18nServiceInstance.getMessage(`${this.name}_values`, arrayValues);
        } else {
            let message = `${this.name}_${this.currentValue}`;
            this.selectedValue.innerText = i18nServiceInstance.getMessage(message);
        }
        this.changeEditValue();
    };
    createHandler=() => event => {
        if (event.type === "click") {
            switch (event.currentTarget) {
              case this.btnPrevValue:
                this.moveEditValue(this.currentIndex - 1);
                break;

              case this.btnNextValue:
                this.moveEditValue(this.currentIndex + 1);
                break;
            }
        }
    };
    changeEditValue=() => {
        let editValueEvent = new CustomEvent(`editSetting${stringServiceInstance.capitalizeFirstLetter(this.name)}`, {
            bubbles: true,
            detail: {
                newValue: this.currentValue
            }
        });
        this.dispatchEvent(editValueEvent);
    };
}

customElements.define("app-select-edit-value", SelectEditValueComponent);

"use strict";

const selectModeLayout = document.createElement("template");

selectModeLayout.innerHTML = `\n\t<input type="radio" name="modes" class="sc-select-mode__input">\n\t<div class="d-flex flex-column align-items-start gap-1 p-2 position-relative sc-select-mode__label btn btn-tertiary">\n\t\t<label class="stretched-link">\n\t\t\t<div class="d-flex align-items-center gap-2 w-100">\n\t\t\t\t<app-icon data-size="2em"></app-icon>\n\t\t\t\t<span class="fs-5 text flex-fill"></span>\n\t\t\t</div>\n\t\t\t<span class="fs-6 fw-normal m-0 mb-3"></span>\n\t\t</label>\n\t\t<button class="btn btn-primary position-relative z-1" type="submit"></button>\n\t</div>\n`;

class SelectModeComponent extends HTMLElement {
    inputElement=null;
    submitBtnElement=null;
    iconElement=null;
    labelElement=null;
    textElement=null;
    descriptionElement=null;
    label="";
    checked=false;
    disabled=false;
    active=false;
    constructor() {
        super();
        this.label = this.dataset?.label || this.label;
        this.checked = this.dataset?.checked === "true" || this.checked;
        this.disabled = this.dataset?.disabled === "true" || this.disabled;
        this.active = this.dataset?.active === "true" || this.active;
        this.appendChild(selectModeLayout.content.cloneNode(true));
    }
    connectedCallback() {
        this.inputElement = this.querySelector("input");
        this.submitBtnElement = this.querySelector("button");
        this.labelElement = this.querySelector("label");
        this.iconElement = this.querySelector("app-icon");
        this.textElement = this.querySelector("app-icon + span");
        this.descriptionElement = this.querySelector("label > span");
        this.inputElement.id = stringServiceInstance.normalizeID(this.label);
        this.inputElement.value = this.label;
        this.inputElement.checked = this.checked;
        this.inputElement.disabled = this.disabled;
        this.submitBtnElement.innerText = i18nServiceInstance.getMessage(this.active ? "resetThisMode" : "validateThisMode");
        this.submitBtnElement.title = this.active ? i18nServiceInstance.getMessage("resetThisModeTitle") : "";
        this.labelElement?.setAttribute("for", stringServiceInstance.normalizeID(this.label));
        this.iconElement?.setAttribute("data-name", `${this.label}_border`);
        this.textElement.innerText = i18nServiceInstance.getMessage(`${this.label}Name`);
        this.descriptionElement.innerText = i18nServiceInstance.getMessage(`${this.label}Description`);
        if (this.active) {
            this.setActiveState();
        }
    }
    setActiveState=() => {
        let span = document.createElement("span");
        span.classList.add("fs-5", "text");
        span.innerText = i18nServiceInstance.getMessage("activeMode");
        this.querySelector("label div").appendChild(span);
    };
}

customElements.define("app-select-mode", SelectModeComponent);

"use strict";

const editSettingLayout = document.createElement("template");

editSettingLayout.innerHTML = `\n\t<div class="gap-1 p-3 text-body">\n\t\t<div class="d-flex align-items-center gap-2 mb-2">\n\t\t\t<app-icon id="edit-setting-icon" data-size="2em"></app-icon>\n\t\t\t<p id="edit-setting-title" class="fs-4 fw-bold mb-0"></p>\n\t\t</div>\n\n\t\t<p id="edit-setting-instruction" class="mb-4"></p>\n\n\t\t<app-edit-capital-letters class="sc-edit-setting__setting"></app-edit-capital-letters>\n\t\t<app-edit-clearly-links class="sc-edit-setting__setting"></app-edit-clearly-links>\n\t\t<app-edit-click-facilite class="sc-edit-setting__setting"></app-edit-click-facilite>\n\t\t<app-edit-color-contrast class="sc-edit-setting__setting"></app-edit-color-contrast>\n\t\t<app-edit-color-read class="sc-edit-setting__setting"></app-edit-color-read>\n\t\t<app-edit-cursor-aspect class="sc-edit-setting__setting"></app-edit-cursor-aspect>\n\t\t<app-edit-delete-background-images class="sc-edit-setting__setting"></app-edit-delete-background-images>\n\t\t<app-edit-focus-aspect class="sc-edit-setting__setting"></app-edit-focus-aspect>\n\t\t<app-edit-font-family class="sc-edit-setting__setting"></app-edit-font-family>\n\t\t<app-edit-link-style class="sc-edit-setting__setting"></app-edit-link-style>\n\t\t<app-edit-magnifier class="sc-edit-setting__setting"></app-edit-magnifier>\n\t\t<app-edit-margin-align class="sc-edit-setting__setting"></app-edit-margin-align>\n\t\t<app-edit-navigation-auto class="sc-edit-setting__setting"></app-edit-navigation-auto>\n\t\t<app-edit-read-aloud class="sc-edit-setting__setting"></app-edit-read-aloud>\n\t\t<app-edit-reading-guide class="sc-edit-setting__setting"></app-edit-reading-guide>\n\t\t<app-edit-scroll-aspect class="sc-edit-setting__setting"></app-edit-scroll-aspect>\n\t\t<app-edit-scroll-type class="sc-edit-setting__setting"></app-edit-scroll-type>\n\t\t<app-edit-stop-animations class="sc-edit-setting__setting"></app-edit-stop-animations>\n\t\t<app-edit-text-size class="sc-edit-setting__setting"></app-edit-text-size>\n\t\t<app-edit-text-spacing class="sc-edit-setting__setting"></app-edit-text-spacing>\n\t\t<app-edit-zoom class="sc-edit-setting__setting"></app-edit-zoom>\n\t\t<app-edit-navigation-buttons class="sc-edit-setting__setting"></app-edit-navigation-buttons>\n\t</div>\n`;

class EditSettingComponent extends HTMLElement {
    static observedAttributes=[ "data-setting" ];
    settingIcon=null;
    settingTitle=null;
    settingInstruction=null;
    settingName=null;
    settingsDictionnary=[];
    constructor() {
        super();
        this.appendChild(editSettingLayout.content.cloneNode(true));
        this.querySelectorAll(".sc-edit-setting__setting").forEach((element => {
            element.classList.add("d-none");
            this.settingsDictionnary.push({
                name: stringServiceInstance.normalizeSettingName(element.tagName),
                element: element.tagName
            });
        }));
    }
    connectedCallback() {
        this.settingIcon = this.querySelector("#edit-setting-icon");
        this.settingTitle = this.querySelector("#edit-setting-title");
        this.settingInstruction = this.querySelector("#edit-setting-instruction");
    }
    disconnectedCallback() {
        localStorageServiceInstance.removeItem("current-setting");
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if ("data-setting" === name) {
            this.settingName = stringServiceInstance.normalizeSettingCamelCase(newValue);
            this.settingIcon?.setAttribute("data-name", this.settingName);
            this.settingTitle.innerText = i18nServiceInstance.getMessage(`setting_${this.settingName}`);
            this.settingInstruction.innerText = i18nServiceInstance.getMessage(`setting_${this.settingName}_instruction`);
            this.displaySetting(`edit-${newValue}`);
            localStorageServiceInstance.setItem("current-setting", newValue);
        }
    }
    displaySetting=settingName => {
        this.querySelector(".sc-edit-setting__setting:not(.d-none)")?.classList.add("d-none");
        const setting = this.settingsDictionnary.find((setting => settingName === setting.name));
        this.querySelector(setting.element).classList.remove("d-none");
    };
}

customElements.define("app-edit-setting", EditSettingComponent);

"use strict";

const editClickFaciliteLayout = document.createElement("template");

editClickFaciliteLayout.innerHTML = `\n\t<form class="d-flex flex-column gap-4">\n\t\t<app-select-edit-value id="${PREFIX}select-click-type" data-name="clickType"></app-select-edit-value>\n\t\t<app-select-edit-value id="${PREFIX}select-click-delay" class="d-none" data-name="clickDelay"></app-select-edit-value>\n\t</form>\n`;

class EditClickFaciliteComponent extends HTMLElement {
    selectClickTypeElement=null;
    selectClickDelayElement=null;
    settingValues=null;
    clickTypeValue="";
    clickDelayValue="";
    clickTypeValues=[ `clickType_${DEFAULT_VALUE}`, `clickType_${CLICK_FACILITE_BIG_ZONE}`, `clickType_${CLICK_FACILITE_LONG_CLICK}`, `clickType_${CLICK_FACILITE_AUTO_CLICK}` ];
    clickDelayValues=[ "clickDelay_delay1", "clickDelay_delay2", "clickDelay_delay3", "clickDelay_delay6" ];
    handler;
    constructor() {
        super();
        this.appendChild(editClickFaciliteLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.selectClickTypeElement = this.querySelector(`#${PREFIX}select-click-type`);
        this.selectClickDelayElement = this.querySelector(`#${PREFIX}select-click-delay`);
        this.selectClickTypeElement.addEventListener("editSettingClickType", this.handler);
        this.selectClickDelayElement.addEventListener("editSettingClickDelay", this.handler);
        this.selectClickTypeElement.setAttribute("data-setting-values", this.clickTypeValues.join(","));
        this.selectClickDelayElement.setAttribute("data-setting-values", this.clickDelayValues.join(","));
        modeOfUseServiceInstance.getSetting("clickFacilite").then((result => {
            this.settingValues = result.values.split(",");
            this.clickTypeValue = this.settingValues[result.valueSelected].split("_")[0];
            this.clickDelayValue = this.settingValues[result.valueSelected].split("_")[1];
            const currentIndexClickType = this.clickTypeValues.findIndex((i => i === `clickType_${this.clickTypeValue}`));
            const currentIndexClickDelay = this.clickDelayValue ? this.clickDelayValues.findIndex((i => i === `clickDelay_${this.clickDelayValue}`)) : 0;
            this.selectClickTypeElement.setAttribute("data-index", currentIndexClickType.toString());
            this.selectClickDelayElement.setAttribute("data-index", currentIndexClickDelay.toString());
        }));
    }
    setClickFacilite=() => {
        let value = "";
        if (this.clickTypeValue === DEFAULT_VALUE || this.clickTypeValue === CLICK_FACILITE_BIG_ZONE) {
            value = this.clickTypeValue;
        } else {
            value = `${this.clickTypeValue}_${this.clickDelayValue}`;
        }
        let newSettingIndex = this.settingValues.indexOf(value);
        if (newSettingIndex !== -1) {
            modeOfUseServiceInstance.setSettingValue("clickFacilite", newSettingIndex, true);
        } else {
            modeOfUseServiceInstance.addSettingCustomValue("clickFacilite", 3, value);
        }
        clickFaciliteServiceInstance.setClickFacilite(value);
    };
    createHandler=() => event => {
        switch (event.type) {
          case "editSettingClickType":
            this.clickTypeValue = event.detail.newValue.split("_")[1];
            this.selectClickDelayElement.classList.toggle("d-none", this.clickTypeValue === DEFAULT_VALUE || this.clickTypeValue === CLICK_FACILITE_BIG_ZONE);
            this.setClickFacilite();
            break;

          case "editSettingClickDelay":
            this.clickDelayValue = event.detail.newValue.split("_")[1];
            this.setClickFacilite();
            break;
        }
    };
}

customElements.define("app-edit-click-facilite", EditClickFaciliteComponent);

"use strict";

const editColorContrastLayout = document.createElement("template");

editColorContrastLayout.innerHTML = `\n\t<form>\n\t\t<app-select-edit-value data-name="colorContrast"></app-select-edit-value>\n\t</form>\n`;

class EditColorContrastComponent extends HTMLElement {
    selectColorContrastElement=null;
    settingValues=null;
    colorContrastValues=[ DEFAULT_VALUE, "reinforcedContrasts", "ivory_black", "black_ivory", "white_red", "black_yellow", "white_blue", "yellow_blue", "black_green" ];
    handler;
    constructor() {
        super();
        this.appendChild(editColorContrastLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.selectColorContrastElement = this.querySelector("app-select-edit-value");
        this.selectColorContrastElement.addEventListener("editSettingColorContrast", this.handler);
        this.selectColorContrastElement.setAttribute("data-setting-values", this.colorContrastValues.join(","));
        modeOfUseServiceInstance.getSetting("colorContrast").then((result => {
            this.settingValues = result.values.split(",");
            const currentIndex = this.colorContrastValues.findIndex((i => i === this.settingValues[result.valueSelected]));
            this.selectColorContrastElement.setAttribute("data-index", currentIndex.toString());
        }));
    }
    setColorContrast=value => {
        let newSettingIndex = this.settingValues.indexOf(value);
        let color = value?.split("_")[0];
        let backgroundColor = value?.split("_")[1];
        if (value === "reinforcedContrasts") {
            color = "#000";
            backgroundColor = "#fff";
        } else if (value === DEFAULT_VALUE) {
            color = "inherit";
            backgroundColor = "inherit";
        }
        this.selectColorContrastElement.querySelector("output").style.color = color;
        this.selectColorContrastElement.querySelector("output").style.backgroundColor = backgroundColor;
        if (newSettingIndex !== -1) {
            modeOfUseServiceInstance.setSettingValue("colorContrast", newSettingIndex, true);
        } else {
            modeOfUseServiceInstance.addSettingCustomValue("colorContrast", 3, value);
        }
        colorContrastServiceInstance.setColorsContrasts(value);
        colorReadServiceInstance.applyStyleLast();
    };
    createHandler=() => event => {
        switch (event.type) {
          case "editSettingColorContrast":
            this.setColorContrast(event.detail.newValue);
            break;
        }
    };
}

customElements.define("app-edit-color-contrast", EditColorContrastComponent);

"use strict";

const editColorReadLayout = document.createElement("template");

editColorReadLayout.innerHTML = `\n\t<form class="d-flex flex-column gap-4 text-center">\n\t\t<app-select-edit-value id="${PREFIX}select-color-read-action" data-name="colorReadAction" data-label="true"></app-select-edit-value>\n\t\t<app-select-edit-value id="${PREFIX}select-color-read-scope" data-name="colorReadScope" data-label="true"></app-select-edit-value>\n\t\t<app-color-profile id="${PREFIX}color-read-profile" class="d-none"></app-color-profile>\n\t</form>\n`;

class EditColorReadComponent extends HTMLElement {
    selectColorReadActionElement=null;
    selectColorReadScopeElement=null;
    colorProfileElement=null;
    settingValues=null;
    colorReadActionValue="none";
    colorReadScopeValue="word";
    colorReadActions=[ "none", "splitSyllables", "colorSyllables", "darkBgColor", "lightBgColor" ];
    colorReadScopes=[ "word", "sentence", "paragraph", "all" ];
    handler;
    constructor() {
        super();
        this.appendChild(editColorReadLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.selectColorReadActionElement = this.querySelector(`#${PREFIX}select-color-read-action`);
        this.selectColorReadScopeElement = this.querySelector(`#${PREFIX}select-color-read-scope`);
        this.colorProfileElement = this.querySelector(`#${PREFIX}color-read-profile`);
        this.selectColorReadActionElement.addEventListener("editSettingColorReadAction", this.handler);
        this.selectColorReadScopeElement.addEventListener("editSettingColorReadScope", this.handler);
        this.selectColorReadActionElement.setAttribute("data-setting-values", this.colorReadActions.join(","));
        this.selectColorReadScopeElement.setAttribute("data-setting-values", this.colorReadScopes.join(","));
        modeOfUseServiceInstance.getSetting("colorRead").then((result => {
            this.settingValues = result.values?.split(",");
            const currentValue = this.settingValues?.[result.valueSelected];
            if (currentValue && currentValue !== DEFAULT_VALUE && currentValue !== "none") {
                const parts = currentValue.split("_");
                this.colorReadActionValue = parts[0];
                this.colorReadScopeValue = parts[1] || "word";
            } else {
                this.colorReadActionValue = "none";
                this.colorReadScopeValue = "word";
            }
            const currentActionIndex = this.colorReadActions.findIndex((i => i === this.colorReadActionValue));
            const currentScopeIndex = this.colorReadScopes.findIndex((i => i === this.colorReadScopeValue));
            this.selectColorReadActionElement.setAttribute("data-index", currentActionIndex.toString());
            this.selectColorReadScopeElement.setAttribute("data-index", currentScopeIndex.toString());
            this.toggleScopeVisibility();
            colorReadServiceInstance.loadColorOverrides(true).then(this.toggleProfileVisibility);
        }));
    }
    setColorRead=() => {
        const value = this.colorReadActionValue === "none" ? DEFAULT_VALUE : `${this.colorReadActionValue}_${this.colorReadScopeValue}`;
        let newSettingIndex = this.settingValues.indexOf(value);
        if (newSettingIndex !== -1) {
            modeOfUseServiceInstance.setSettingValue("colorRead", newSettingIndex, true);
        } else {
            modeOfUseServiceInstance.addSettingCustomValue("colorRead", 3, value);
        }
        colorReadServiceInstance.setColorRead(value);
    };
    toggleScopeVisibility=() => {
        if (this.colorReadActionValue === "none") {
            this.selectColorReadScopeElement.style.display = "none";
        } else {
            this.selectColorReadScopeElement.style.display = "";
        }
    };
    toggleProfileVisibility=() => {
        const showProfile = this.colorReadActionValue === "darkBgColor" || this.colorReadActionValue === "lightBgColor";
        if (showProfile) {
            this.colorProfileElement.classList.remove("d-none");
            const profileKey = this.colorReadActionValue;
            const bgColor = this.colorReadActionValue === "darkBgColor" ? "black" : "white";
            this.colorProfileElement.setAttribute("data-profile-key", profileKey);
            this.colorProfileElement.setAttribute("data-background", bgColor);
            this.colorProfileElement.setAttribute("data-profile", JSON.stringify(colorReadServiceInstance.getColorProfile(profileKey)));
        } else {
            this.colorProfileElement.classList.add("d-none");
        }
    };
    createHandler=() => event => {
        switch (event.type) {
          case "editSettingColorReadAction":
            this.colorReadActionValue = event.detail.newValue;
            this.toggleScopeVisibility();
            this.toggleProfileVisibility();
            this.setColorRead();
            break;

          case "editSettingColorReadScope":
            this.colorReadScopeValue = event.detail.newValue;
            this.setColorRead();
            break;
        }
    };
}

customElements.define("app-edit-color-read", EditColorReadComponent);

"use strict";

const editCursorAspectLayout = document.createElement("template");

editCursorAspectLayout.innerHTML = `\n\t<form class="d-flex flex-column gap-4">\n\t\t<app-select-edit-value id="${PREFIX}select-cursor-size" data-name="cursorSize" data-label="true"></app-select-edit-value>\n\t\t<app-select-edit-value id="${PREFIX}select-cursor-color" class="d-none" data-name="cursorColor" data-label="true"></app-select-edit-value>\n\n\t\t<div class="d-flex flex-wrap gap-2 bg-light p-3" id="${PREFIX}example-cursor"></div>\n\t</form>\n`;

class EditCursorAspectComponent extends HTMLElement {
    selectCursorSizeElement=null;
    selectCursorColorElement=null;
    settingValues=null;
    cursorSizeValue="";
    cursorColorValue="";
    cursorSizeValues=[ `cursorSize_${DEFAULT_VALUE}`, "cursorSize_bigCursor", "cursorSize_hugeCursor" ];
    cursorColorValues=[ `cursorColor_${DEFAULT_VALUE}`, "cursorColor_white", "cursorColor_blue", "cursorColor_red", "cursorColor_yellow", "cursorColor_green", "cursorColor_black" ];
    handler;
    constructor() {
        super();
        this.appendChild(editCursorAspectLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.selectCursorSizeElement = this.querySelector(`#${PREFIX}select-cursor-size`);
        this.selectCursorColorElement = this.querySelector(`#${PREFIX}select-cursor-color`);
        this.selectCursorSizeElement.addEventListener("editSettingCursorSize", this.handler);
        this.selectCursorColorElement.addEventListener("editSettingCursorColor", this.handler);
        this.selectCursorSizeElement.setAttribute("data-setting-values", this.cursorSizeValues.join(","));
        this.selectCursorColorElement.setAttribute("data-setting-values", this.cursorColorValues.join(","));
        modeOfUseServiceInstance.getSetting("cursorAspect").then((result => {
            this.settingValues = result.values.split(",");
            this.cursorSizeValue = this.settingValues[result.valueSelected].split("_")[0];
            this.cursorColorValue = this.settingValues[result.valueSelected].split("_")[1];
            const currentIndexCursorSize = this.cursorSizeValues.findIndex((i => i === `cursorSize_${this.cursorSizeValue}`));
            const currentIndexCursorColor = this.cursorColorValues.findIndex((i => i === `cursorColor_${this.cursorColorValue}`));
            this.selectCursorSizeElement.setAttribute("data-index", currentIndexCursorSize.toString());
            this.selectCursorColorElement.setAttribute("data-index", currentIndexCursorColor.toString());
        }));
    }
    setCursorAspect=() => {
        let value = "";
        if (this.cursorSizeValue === DEFAULT_VALUE) {
            value = DEFAULT_VALUE;
            this.setExampleCursor(true);
        } else {
            value = `${this.cursorSizeValue}_${this.cursorColorValue}`;
            this.setExampleCursor();
        }
        let newSettingIndex = this.settingValues.indexOf(value);
        if (newSettingIndex !== -1) {
            modeOfUseServiceInstance.setSettingValue("cursorAspect", newSettingIndex, true);
        } else {
            modeOfUseServiceInstance.addSettingCustomValue("cursorAspect", 3, value);
        }
        cursorAspectServiceInstance.setCursor(value);
    };
    setExampleCursor=(deleteExample = false) => {
        let containerExample = this.querySelector(`#${PREFIX}example-cursor`);
        containerExample.innerHTML = "";
        if (deleteExample) {
            containerExample.innerText = i18nServiceInstance.getMessage("cursorAspect_empty_example");
        } else {
            let size = this.cursorSizeValue === "bigCursor" ? CURSOR_SIZE_BIG : CURSOR_SIZE_HUGE;
            const cursorArray = [ {
                name: "default",
                strokeWidth: 6
            }, {
                name: "pointer",
                strokeWidth: 6
            }, {
                name: "text",
                strokeWidth: 4
            } ];
            cursorArray.forEach((cursor => {
                const cursorSvg = cursorAspectServiceInstance.drawCursor(cursor.name, Number(size), this.cursorColorValue, cursor.strokeWidth);
                let cursorElt = (new DOMParser).parseFromString(cursorSvg, "text/html");
                containerExample.appendChild(cursorElt.documentElement.querySelector("svg"));
            }));
        }
    };
    createHandler=() => event => {
        switch (event.type) {
          case "editSettingCursorSize":
            this.cursorSizeValue = event.detail.newValue.split("_")[1];
            this.selectCursorColorElement.classList.toggle("d-none", this.cursorSizeValue === `cursorSize_${DEFAULT_VALUE}`);
            this.setCursorAspect();
            break;

          case "editSettingCursorColor":
            this.cursorColorValue = event.detail.newValue.split("_")[1] === DEFAULT_VALUE ? cursorAspectServiceInstance.getOSDefaultCursorColor() : event.detail.newValue.split("_")[1];
            this.setCursorAspect();
            break;
        }
    };
}

customElements.define("app-edit-cursor-aspect", EditCursorAspectComponent);

"use strict";

const editDeleteBackgroundImagesLayout = document.createElement("template");

editDeleteBackgroundImagesLayout.innerHTML = `\n\t<form>\n\t\t<app-select-edit-value data-name="deleteBackgroundImages"></app-select-edit-value>\n\t</form>\n`;

class EditDeleteBackgroundImagesComponent extends HTMLElement {
    selectDeleteBgImgElement=null;
    settingValues=null;
    deleteBackgroundImagesValues=[ DEFAULT_VALUE, "backgroundTransparent", "backgroundForegroundTransparent" ];
    handler;
    constructor() {
        super();
        this.appendChild(editDeleteBackgroundImagesLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.selectDeleteBgImgElement = this.querySelector("app-select-edit-value");
        this.selectDeleteBgImgElement.addEventListener("editSettingDeleteBackgroundImages", this.handler);
        this.selectDeleteBgImgElement.setAttribute("data-setting-values", this.deleteBackgroundImagesValues.join(","));
        modeOfUseServiceInstance.getSetting("deleteBackgroundImages").then((result => {
            this.settingValues = result.values.split(",");
            const currentIndex = this.deleteBackgroundImagesValues.findIndex((i => i === this.settingValues[result.valueSelected]));
            this.selectDeleteBgImgElement.setAttribute("data-index", currentIndex.toString());
        }));
    }
    setDeleteBackgroundImages=value => {
        let newSettingIndex = this.settingValues.indexOf(value);
        if (newSettingIndex !== -1) {
            modeOfUseServiceInstance.setSettingValue("deleteBackgroundImages", newSettingIndex, true);
        } else {
            modeOfUseServiceInstance.addSettingCustomValue("deleteBackgroundImages", 3, value);
        }
        deleteBackgroundImagesServiceInstance.setDeleteBackgroundImages(value);
    };
    createHandler=() => event => {
        switch (event.type) {
          case "editSettingDeleteBackgroundImages":
            this.setDeleteBackgroundImages(event.detail.newValue);
            break;
        }
    };
}

customElements.define("app-edit-delete-background-images", EditDeleteBackgroundImagesComponent);

"use strict";

const editFocusAspectLayout = document.createElement("template");

editFocusAspectLayout.innerHTML = `\n\t<form class="d-flex flex-column gap-4">\n\t\t<app-select-edit-value id="${PREFIX}select-focus-size" data-name="focusSize" data-label="true"></app-select-edit-value>\n\t\t<app-select-edit-value id="${PREFIX}select-focus-color" data-name="focusColor" data-label="true"></app-select-edit-value>\n\n\t\t<p>Exemple de texte avec le <span id="${PREFIX}example-focus">focus</span>.</p>\n\t</form>\n`;

class EditFocusAspectComponent extends HTMLElement {
    selectFocusSizeElement=null;
    selectFocusColorElement=null;
    settingValues=null;
    focusSizeValue="";
    focusColorValue="";
    focusSizeValues=[ DEFAULT_VALUE, "focusSize_big", "focusSize_huge" ];
    focusColorValues=[ DEFAULT_VALUE, "focusColor_white", "focusColor_blue", "focusColor_red", "focusColor_yellow", "focusColor_green", "focusColor_black" ];
    handler;
    constructor() {
        super();
        this.appendChild(editFocusAspectLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.selectFocusSizeElement = this.querySelector(`#${PREFIX}select-focus-size`);
        this.selectFocusColorElement = this.querySelector(`#${PREFIX}select-focus-color`);
        this.selectFocusSizeElement.addEventListener("editSettingFocusSize", this.handler);
        this.selectFocusColorElement.addEventListener("editSettingFocusColor", this.handler);
        this.selectFocusSizeElement.setAttribute("data-setting-values", this.focusSizeValues.join(","));
        this.selectFocusColorElement.setAttribute("data-setting-values", this.focusColorValues.join(","));
        modeOfUseServiceInstance.getSetting("focusAspect").then((result => {
            this.settingValues = result.values.split(",");
            this.focusSizeValue = this.settingValues[result.valueSelected]?.split("_")[0];
            this.focusColorValue = this.settingValues[result.valueSelected]?.split("_")[1];
            const currentIndexFocusSize = this.focusSizeValues.findIndex((i => i === `focusSize_${this.focusSizeValue}`));
            const currentIndexFocusColor = this.focusColorValues.findIndex((i => i === `focusColor_${this.focusColorValue}`));
            this.selectFocusSizeElement.setAttribute("data-index", currentIndexFocusSize.toString());
            this.selectFocusColorElement.setAttribute("data-index", currentIndexFocusColor.toString());
        }));
    }
    setFocusAspect=() => {
        let value = "";
        if (this.focusSizeValue === DEFAULT_VALUE && this.focusColorValue === DEFAULT_VALUE) {
            value = DEFAULT_VALUE;
        } else {
            value = `${this.focusSizeValue}_${this.focusColorValue}`;
        }
        let newSettingIndex = this.settingValues.indexOf(value);
        if (newSettingIndex !== -1) {
            modeOfUseServiceInstance.setSettingValue("focusAspect", newSettingIndex, true);
        } else {
            modeOfUseServiceInstance.addSettingCustomValue("focusAspect", 3, value);
        }
        this.setExampleFocus();
        focusAspectServiceInstance.setFocus(value);
    };
    setExampleFocus=() => {
        let spanExample = this.querySelector(`#${PREFIX}example-focus`);
        let size = this.focusSizeValue;
        let color = this.focusColorValue;
        const styleFocusSize = size !== DEFAULT_VALUE ? size === "big" ? FOCUS_SIZE_BIG : FOCUS_SIZE_HUGE : "";
        const styleFocusColor = color !== DEFAULT_VALUE ? color : "";
        spanExample.style.outlineStyle = "solid";
        spanExample.style.outlineWidth = styleFocusSize;
        spanExample.style.outlineColor = styleFocusColor;
    };
    createHandler=() => event => {
        switch (event.type) {
          case "editSettingFocusSize":
            if (event.detail.newValue === DEFAULT_VALUE) {
                this.focusSizeValue = DEFAULT_VALUE;
            } else {
                this.focusSizeValue = event.detail.newValue.split("_")[1];
            }
            this.setFocusAspect();
            break;

          case "editSettingFocusColor":
            if (event.detail.newValue === DEFAULT_VALUE) {
                this.focusColorValue = DEFAULT_VALUE;
            } else {
                this.focusColorValue = event.detail.newValue.split("_")[1];
            }
            this.setFocusAspect();
            break;
        }
    };
}

customElements.define("app-edit-focus-aspect", EditFocusAspectComponent);

"use strict";

const editFontFamilyLayout = document.createElement("template");

editFontFamilyLayout.innerHTML = `\n\t<form>\n\t\t<app-select-edit-value data-name="fontFamily"></app-select-edit-value>\n\t</form>\n`;

class EditFontFamilyComponent extends HTMLElement {
    selectFontFamilyElement=null;
    settingValues=null;
    fontFamilyValues=fontFamilyServiceInstance.getFontList();
    handler;
    constructor() {
        super();
        this.appendChild(editFontFamilyLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.selectFontFamilyElement = this.querySelector("app-select-edit-value");
        this.selectFontFamilyElement.addEventListener("editSettingFontFamily", this.handler);
        this.selectFontFamilyElement.setAttribute("data-setting-values", this.fontFamilyValues.join(","));
        modeOfUseServiceInstance.getSetting("fontFamily").then((result => {
            this.settingValues = result.values.split(",");
            const currentIndex = this.fontFamilyValues.findIndex((i => i === this.settingValues[result.valueSelected]));
            this.selectFontFamilyElement.setAttribute("data-index", currentIndex.toString());
            this.applyFontPreview(this.settingValues[result.valueSelected]);
        }));
    }
    setFontFamily=value => {
        let newSettingIndex = this.settingValues.indexOf(value);
        if (newSettingIndex !== -1) {
            modeOfUseServiceInstance.setSettingValue("fontFamily", newSettingIndex, true);
        } else {
            modeOfUseServiceInstance.addSettingCustomValue("fontFamily", 3, value);
        }
        this.applyFontPreview(value);
        fontFamilyServiceInstance.setFontFamily(value);
    };
    applyFontPreview=fontValue => {
        if (!this.selectFontFamilyElement) return;
        this.selectFontFamilyElement.style.fontFamily = "";
        if (fontValue === DEFAULT_VALUE) {
            return;
        }
        const fontInfo = fontFamilyServiceInstance.getFontInfo(fontValue);
        if (fontInfo) {
            this.selectFontFamilyElement.querySelector("output").setAttribute("style", `font-family: ${fontValue}, ${fontInfo.generic} !important`);
        }
    };
    createHandler=() => event => {
        switch (event.type) {
          case "editSettingFontFamily":
            this.setFontFamily(event.detail.newValue);
            break;
        }
    };
}

customElements.define("app-edit-font-family", EditFontFamilyComponent);

"use strict";

const editLinkStyleLayout = document.createElement("template");

editLinkStyleLayout.innerHTML = `\n\t<form class="d-flex flex-column gap-4">\n\t\t<app-select-edit-value id="${PREFIX}select-color-link" data-name="linkColor" data-label="true"></app-select-edit-value>\n\t\t<app-select-edit-value id="${PREFIX}select-color-active-link" data-name="linkPointedColor" data-label="true"></app-select-edit-value>\n\t\t<app-select-edit-value id="${PREFIX}select-color-visited-link" data-name="linkVisitedColor" data-label="true"></app-select-edit-value>\n\t</form>\n`;

class EditLinkStyleComponent extends HTMLElement {
    selectColorLinkElement=null;
    selectColorActiveLinkElement=null;
    selectColorVisitedLinkElement=null;
    settingValues=null;
    colorLinkValue="";
    colorActiveLinkValue="";
    colorVisitedLinkValue="";
    colorLinkValues=[ `linkColor_${DEFAULT_VALUE}`, "linkColor_lightblue", "linkColor_lightgreen", "linkColor_yellow", "linkColor_orange", "linkColor_pink", "linkColor_black", "linkColor_darkblue", "linkColor_darkgreen", "linkColor_red", "linkColor_purple", "linkColor_brown" ];
    handler;
    constructor() {
        super();
        this.appendChild(editLinkStyleLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.selectColorLinkElement = this.querySelector(`#${PREFIX}select-color-link`);
        this.selectColorActiveLinkElement = this.querySelector(`#${PREFIX}select-color-active-link`);
        this.selectColorVisitedLinkElement = this.querySelector(`#${PREFIX}select-color-visited-link`);
        this.selectColorLinkElement.addEventListener("editSettingLinkColor", this.handler);
        this.selectColorActiveLinkElement.addEventListener("editSettingLinkPointedColor", this.handler);
        this.selectColorVisitedLinkElement.addEventListener("editSettingLinkVisitedColor", this.handler);
        this.selectColorLinkElement.setAttribute("data-setting-values", this.colorLinkValues.join(","));
        this.selectColorActiveLinkElement.setAttribute("data-setting-values", this.colorLinkValues.join(","));
        this.selectColorVisitedLinkElement.setAttribute("data-setting-values", this.colorLinkValues.join(","));
        modeOfUseServiceInstance.getSetting("linkStyle").then((result => {
            this.settingValues = result.values.split(",");
            this.colorLinkValue = this.settingValues[result.valueSelected]?.split("_")[0];
            this.colorActiveLinkValue = this.settingValues[result.valueSelected]?.split("_")[1];
            this.colorVisitedLinkValue = this.settingValues[result.valueSelected]?.split("_")[2];
            const currentIndexColorLink = this.colorLinkValues.findIndex((i => i === `linkColor_${this.colorLinkValue}`));
            const currentIndexColorActiveLink = this.colorLinkValues.findIndex((i => i === `linkColor_${this.colorActiveLinkValue}`));
            const currentIndexColorVisitedLink = this.colorLinkValues.findIndex((i => i === `linkColor_${this.colorVisitedLinkValue}`));
            this.selectColorLinkElement.setAttribute("data-index", currentIndexColorLink.toString());
            this.selectColorActiveLinkElement.setAttribute("data-index", currentIndexColorActiveLink.toString());
            this.selectColorVisitedLinkElement.setAttribute("data-index", currentIndexColorVisitedLink.toString());
        }));
    }
    setLinkStyle=() => {
        let value = "";
        if (this.colorLinkValue === DEFAULT_VALUE && this.colorActiveLinkValue === DEFAULT_VALUE && this.colorVisitedLinkValue === DEFAULT_VALUE) {
            value = DEFAULT_VALUE;
        } else {
            value = `${this.colorLinkValue}_${this.colorActiveLinkValue}_${this.colorVisitedLinkValue}`;
        }
        let newSettingIndex = this.settingValues.indexOf(value);
        if (newSettingIndex !== -1) {
            modeOfUseServiceInstance.setSettingValue("linkStyle", newSettingIndex, true);
        } else {
            modeOfUseServiceInstance.addSettingCustomValue("linkStyle", 3, value);
        }
        linkStyleServiceInstance.setLinkStyle(value);
    };
    createHandler=() => event => {
        switch (event.type) {
          case "editSettingLinkColor":
            this.colorLinkValue = event.detail.newValue.split("_")[1];
            this.setLinkStyle();
            break;

          case "editSettingLinkPointedColor":
            this.colorActiveLinkValue = event.detail.newValue.split("_")[1];
            this.setLinkStyle();
            break;

          case "editSettingLinkVisitedColor":
            this.colorVisitedLinkValue = event.detail.newValue.split("_")[1];
            this.setLinkStyle();
            break;
        }
    };
}

customElements.define("app-edit-link-style", EditLinkStyleComponent);

"use strict";

const editMagnifierLayout = document.createElement("template");

editMagnifierLayout.innerHTML = `\n\t<form>\n\t\t<app-select-edit-value data-name="magnifier"></app-select-edit-value>\n\t</form>\n`;

class EditMagnifierComponent extends HTMLElement {
    selectMagnifierElement=null;
    settingValues=null;
    magnifierValues=[ DEFAULT_VALUE, "zoom2", "zoom5", "zoom10", "zoom15" ];
    handler;
    constructor() {
        super();
        this.appendChild(editMagnifierLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.selectMagnifierElement = this.querySelector("app-select-edit-value");
        this.selectMagnifierElement.addEventListener("editSettingMagnifier", this.handler);
        this.selectMagnifierElement.setAttribute("data-setting-values", this.magnifierValues.join(","));
        this.querySelector("form").addEventListener("change", this.handler);
        modeOfUseServiceInstance.getSetting("magnifier").then((result => {
            this.settingValues = result.values.split(",");
            const currentIndex = this.magnifierValues.findIndex((i => i === this.settingValues[result.valueSelected]));
            this.selectMagnifierElement.setAttribute("data-index", currentIndex.toString());
        }));
    }
    setMagnifier=value => {
        let newSettingIndex = this.settingValues.indexOf(value);
        if (newSettingIndex !== -1) {
            modeOfUseServiceInstance.setSettingValue("magnifier", newSettingIndex, true);
        } else {
            modeOfUseServiceInstance.addSettingCustomValue("magnifier", 3, value);
        }
        magnifierServiceInstance.setMagnifier(value);
    };
    createHandler=() => event => {
        switch (event.type) {
          case "editSettingMagnifier":
            this.setMagnifier(event.detail.newValue);
            break;
        }
    };
}

customElements.define("app-edit-magnifier", EditMagnifierComponent);

"use strict";

const editMarginAlignLayout = document.createElement("template");

editMarginAlignLayout.innerHTML = `\n\t<form>\n\t\t<app-select-edit-value data-name="marginAlign"></app-select-edit-value>\n\t</form>\n`;

class EditMarginAlignComponent extends HTMLElement {
    selectMarginAlignElement=null;
    settingValues=null;
    marginAlignValues=[ DEFAULT_VALUE, "alignLeft", "marginLeft", "marginList" ];
    handler;
    constructor() {
        super();
        this.appendChild(editMarginAlignLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.selectMarginAlignElement = this.querySelector("app-select-edit-value");
        this.selectMarginAlignElement.addEventListener("editSettingMarginAlign", this.handler);
        this.selectMarginAlignElement.setAttribute("data-setting-values", this.marginAlignValues.join(","));
        modeOfUseServiceInstance.getSetting("marginAlign").then((result => {
            this.settingValues = result.values.split(",");
            const currentIndex = this.marginAlignValues.findIndex((i => i === this.settingValues[result.valueSelected]));
            this.selectMarginAlignElement.setAttribute("data-index", currentIndex.toString());
        }));
    }
    setMarginAlign=value => {
        let newSettingIndex = this.settingValues.indexOf(value);
        if (newSettingIndex !== -1) {
            modeOfUseServiceInstance.setSettingValue("marginAlign", newSettingIndex, true);
        } else {
            modeOfUseServiceInstance.addSettingCustomValue("marginAlign", 3, value);
        }
        marginAlignServiceInstance.setMargin(value);
    };
    createHandler=() => event => {
        switch (event.type) {
          case "editSettingMarginAlign":
            this.setMarginAlign(event.detail.newValue);
            break;
        }
    };
}

customElements.define("app-edit-margin-align", EditMarginAlignComponent);

"use strict";

const editNavigationAutoLayout = document.createElement("template");

editNavigationAutoLayout.innerHTML = `\n\t<form class="d-flex flex-column gap-4">\n\t\t<fieldset>\n\t\t\t<legend class="fs-5" data-i18n="navigationAuto_label"></legend>\n\t\t\t<div class="btn-group w-100" role="group">\n\t\t\t\t\t<input class="btn-check" type="radio" name="navigationAuto" id="${PREFIX}${DEFAULT_VALUE}-navigation-auto" value="${DEFAULT_VALUE}" autocomplete="off">\n\t\t\t\t\t<label class="btn btn-secondary" for="${PREFIX}${DEFAULT_VALUE}-navigation-auto" data-i18n="navigationAuto_inactive"></label>\n\t\t\t\t\t<input class="btn-check" type="radio" name="navigationAuto" id="${PREFIX}autoFocus-navigation-auto" value="autoFocus" autocomplete="off">\n\t\t\t\t\t<label class="btn btn-secondary" for="${PREFIX}autoFocus-navigation-auto" data-i18n="navigationAuto_active"></label>\n\t\t\t</div>\n\t\t</fieldset>\n\n\t\t<app-select-edit-value class="d-none" data-name="navigationDelay"></app-select-edit-value>\n\t</form>\n`;

class EditNavigationAutoComponent extends HTMLElement {
    selectNavigationDelayElement=null;
    settingValues=null;
    navigationDelayValues=[ "navigationDelay_delay1", "navigationDelay_delay2", "navigationDelay_delay3", "navigationDelay_delay6" ];
    navigationAuto;
    delay;
    handler;
    constructor() {
        super();
        this.appendChild(editNavigationAutoLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.selectNavigationDelayElement = this.querySelector("app-select-edit-value");
        this.selectNavigationDelayElement.addEventListener("editSettingNavigationDelay", this.handler);
        this.selectNavigationDelayElement.setAttribute("data-setting-values", this.navigationDelayValues.join(","));
        this.querySelector("form").addEventListener("change", this.handler);
        modeOfUseServiceInstance.getSetting("navigationAuto").then((result => {
            this.settingValues = result.values.split(",");
            this.navigationAuto = this.settingValues[result.valueSelected].split("_")[0];
            this.delay = this.settingValues[result.valueSelected].split("_")[1];
            this.querySelector(`input[name="navigationAuto"][id="${PREFIX}${this.navigationAuto}-navigation-auto"]`).checked = true;
            const currentIndex = this.delay ? this.navigationDelayValues.findIndex((i => i === `navigationDelay_${this.delay}`)) : 0;
            this.selectNavigationDelayElement.classList.toggle("d-none", this.navigationAuto === DEFAULT_VALUE);
            this.selectNavigationDelayElement.setAttribute("data-index", currentIndex.toString());
        }));
    }
    setNavigationAuto=() => {
        let value = "";
        if (this.navigationAuto === DEFAULT_VALUE) {
            value = DEFAULT_VALUE;
        } else {
            value = `${this.navigationAuto}_${this.delay}`;
        }
        let newSettingIndex = this.settingValues.indexOf(value);
        if (newSettingIndex !== -1) {
            modeOfUseServiceInstance.setSettingValue("navigationAuto", newSettingIndex, true);
        } else {
            modeOfUseServiceInstance.addSettingCustomValue("navigationAuto", 3, value);
        }
        navigationAutoServiceInstance.setNavigationAuto(value);
    };
    createHandler=() => event => {
        switch (event.type) {
          case "change":
            this.navigationAuto = this.querySelector(`input[name="navigationAuto"]:checked`).value;
            this.selectNavigationDelayElement.classList.toggle("d-none", this.navigationAuto === DEFAULT_VALUE);
            this.setNavigationAuto();
            break;

          case "editSettingNavigationDelay":
            this.delay = event.detail.newValue.split("_")[1];
            this.setNavigationAuto();
            break;
        }
    };
}

customElements.define("app-edit-navigation-auto", EditNavigationAutoComponent);

"use strict";

const editReadAloudLayout = document.createElement("template");

editReadAloudLayout.innerHTML = `\n\t<form>\n\t\t<app-select-edit-value data-name="readAloud"></app-select-edit-value>\n\t</form>\n`;

class EditReadAloudComponent extends HTMLElement {
    selectReadAloudElement=null;
    settingValues=null;
    readAloudValues=[ DEFAULT_VALUE, "word", "sentence", "paragraph", "all" ];
    handler;
    constructor() {
        super();
        this.appendChild(editReadAloudLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.selectReadAloudElement = this.querySelector("app-select-edit-value");
        this.selectReadAloudElement.addEventListener("editSettingReadAloud", this.handler);
        this.selectReadAloudElement.setAttribute("data-setting-values", this.readAloudValues.join(","));
        modeOfUseServiceInstance.getSetting("readAloud").then((result => {
            this.settingValues = result.values.split(",");
            const currentIndex = this.readAloudValues.findIndex((i => i === this.settingValues[result.valueSelected]));
            this.selectReadAloudElement.setAttribute("data-index", currentIndex.toString());
        }));
    }
    setReadAloud=value => {
        let newSettingIndex = this.settingValues.indexOf(value);
        if (newSettingIndex !== -1) {
            modeOfUseServiceInstance.setSettingValue("readAloud", newSettingIndex, true);
        } else {
            modeOfUseServiceInstance.addSettingCustomValue("readAloud", 3, value);
        }
        readAloudServiceInstance.setReadAloud(value);
    };
    createHandler=() => event => {
        switch (event.type) {
          case "editSettingReadAloud":
            this.setReadAloud(event.detail.newValue);
            break;
        }
    };
}

customElements.define("app-edit-read-aloud", EditReadAloudComponent);

"use strict";

const editReadingGuideLayout = document.createElement("template");

editReadingGuideLayout.innerHTML = `\n\t<form>\n\t\t<app-select-edit-value data-name="readingGuide"></app-select-edit-value>\n\t</form>\n`;

class EditReadingGuideComponent extends HTMLElement {
    selectReadingGuideElement=null;
    settingValues=null;
    readingGuideValues=[ DEFAULT_VALUE, "ruleGuide", "maskGuide", "alternatingLines" ];
    handler;
    constructor() {
        super();
        this.appendChild(editReadingGuideLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.selectReadingGuideElement = this.querySelector("app-select-edit-value");
        this.selectReadingGuideElement.addEventListener("editSettingReadingGuide", this.handler);
        this.selectReadingGuideElement.setAttribute("data-setting-values", this.readingGuideValues.join(","));
        modeOfUseServiceInstance.getSetting("readingGuide").then((result => {
            this.settingValues = result.values.split(",");
            const currentIndex = this.readingGuideValues.findIndex((i => i === this.settingValues[result.valueSelected]));
            this.selectReadingGuideElement.setAttribute("data-index", currentIndex.toString());
        }));
    }
    setReadingGuide=value => {
        let newSettingIndex = this.settingValues.indexOf(value);
        if (newSettingIndex !== -1) {
            modeOfUseServiceInstance.setSettingValue("readingGuide", newSettingIndex, true);
        } else {
            modeOfUseServiceInstance.addSettingCustomValue("readingGuide", 3, value);
        }
        readingGuideServiceInstance.setReadingMaskGuide(value);
    };
    createHandler=() => event => {
        switch (event.type) {
          case "editSettingReadingGuide":
            this.setReadingGuide(event.detail.newValue);
            break;
        }
    };
}

customElements.define("app-edit-reading-guide", EditReadingGuideComponent);

"use strict";

const editScrollAspectLayout = document.createElement("template");

editScrollAspectLayout.innerHTML = `\n\t<form class="d-flex flex-column gap-4">\n\t\t<app-select-edit-value id="${PREFIX}select-scroll-size" data-name="scrollSize" data-label="true"></app-select-edit-value>\n\t\t<app-select-edit-value id="${PREFIX}select-scroll-color" data-name="scrollColor" data-label="true"></app-select-edit-value>\n\t</form>\n`;

class EditScrollAspectComponent extends HTMLElement {
    selectScrollSizeElement=null;
    selectScrollColorElement=null;
    settingValues=null;
    scrollSizeValue="";
    scrollColorValue="";
    scrollSizeValues=[ DEFAULT_VALUE, "scrollSize_big", "scrollSize_huge" ];
    scrollColorValues=[ DEFAULT_VALUE, "scrollColor_white", "scrollColor_blue", "scrollColor_red", "scrollColor_yellow", "scrollColor_green", "scrollColor_black" ];
    handler;
    constructor() {
        super();
        this.appendChild(editScrollAspectLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.selectScrollSizeElement = this.querySelector(`#${PREFIX}select-scroll-size`);
        this.selectScrollColorElement = this.querySelector(`#${PREFIX}select-scroll-color`);
        this.selectScrollSizeElement.addEventListener("editSettingScrollSize", this.handler);
        this.selectScrollColorElement.addEventListener("editSettingScrollColor", this.handler);
        this.selectScrollSizeElement.setAttribute("data-setting-values", this.scrollSizeValues.join(","));
        this.selectScrollColorElement.setAttribute("data-setting-values", this.scrollColorValues.join(","));
        modeOfUseServiceInstance.getSetting("scrollAspect").then((result => {
            this.settingValues = result.values?.split(",");
            this.scrollSizeValue = this.settingValues[result.valueSelected]?.split("_")[0];
            this.scrollColorValue = this.settingValues[result.valueSelected]?.split("_")[1];
            const currentIndexScrollSize = this.scrollSizeValues.findIndex((i => i === `scrollSize_${this.scrollSizeValue}`));
            const currentIndexScrollColor = this.scrollColorValues.findIndex((i => i === `scrollColor_${this.scrollColorValue}`));
            this.selectScrollSizeElement.setAttribute("data-index", currentIndexScrollSize.toString());
            this.selectScrollColorElement.setAttribute("data-index", currentIndexScrollColor.toString());
        }));
    }
    setScrollAspect=() => {
        let value = "";
        if (this.scrollColorValue === DEFAULT_VALUE) {
            value = this.scrollSizeValue;
        } else {
            value = `${this.scrollSizeValue}_${this.scrollColorValue}`;
        }
        let newSettingIndex = this.settingValues.indexOf(value);
        if (newSettingIndex !== -1) {
            modeOfUseServiceInstance.setSettingValue("scrollAspect", newSettingIndex, true);
        } else {
            modeOfUseServiceInstance.addSettingCustomValue("scrollAspect", 3, value);
        }
        scrollAspectServiceInstance.setScrollAspect(value);
    };
    createHandler=() => event => {
        switch (event.type) {
          case "editSettingScrollSize":
            if (event.detail.newValue === DEFAULT_VALUE) {
                this.scrollSizeValue = DEFAULT_VALUE;
            } else {
                this.scrollSizeValue = event.detail.newValue.split("_")[1];
            }
            this.setScrollAspect();
            break;

          case "editSettingScrollColor":
            if (event.detail.newValue === DEFAULT_VALUE) {
                this.scrollColorValue = DEFAULT_VALUE;
            } else {
                this.scrollColorValue = event.detail.newValue.split("_")[1];
            }
            this.setScrollAspect();
            break;
        }
    };
}

customElements.define("app-edit-scroll-aspect", EditScrollAspectComponent);

"use strict";

const editTextSizeLayout = document.createElement("template");

editTextSizeLayout.innerHTML = `\n\t<form>\n\t\t<app-select-edit-value data-name="textSize"></app-select-edit-value>\n\t</form>\n`;

class EditTextSizeComponent extends HTMLElement {
    selectTextSizeElement=null;
    settingValues=null;
    textSizeValues=[ DEFAULT_VALUE, "110", "130", "160", "200", "350", "500" ];
    handler;
    constructor() {
        super();
        this.appendChild(editTextSizeLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.selectTextSizeElement = this.querySelector("app-select-edit-value");
        this.selectTextSizeElement.addEventListener("editSettingTextSize", this.handler);
        this.selectTextSizeElement.setAttribute("data-setting-values", this.textSizeValues.join(","));
        modeOfUseServiceInstance.getSetting("textSize").then((result => {
            this.settingValues = result.values.split(",");
            const currentIndex = this.textSizeValues.findIndex((i => i === this.settingValues[result.valueSelected]));
            this.selectTextSizeElement.setAttribute("data-index", currentIndex.toString());
        }));
    }
    setTextSize=value => {
        let newSettingIndex = this.settingValues.indexOf(value);
        if (newSettingIndex !== -1) {
            modeOfUseServiceInstance.setSettingValue("textSize", newSettingIndex, true);
        } else {
            modeOfUseServiceInstance.addSettingCustomValue("textSize", 3, value);
        }
        textSizeServiceInstance.setFontSize(value);
    };
    createHandler=() => event => {
        switch (event.type) {
          case "editSettingTextSize":
            this.setTextSize(event.detail.newValue);
            break;
        }
    };
}

customElements.define("app-edit-text-size", EditTextSizeComponent);

"use strict";

const editTextSpacingLayout = document.createElement("template");

editTextSpacingLayout.innerHTML = `\n\t<form>\n\t\t<app-select-edit-value data-name="textSpacing"></app-select-edit-value>\n\t</form>\n`;

class EditTextSpacingComponent extends HTMLElement {
    selectTextSpacingElement=null;
    settingValues=null;
    textSpacingValues=[ DEFAULT_VALUE, "spacingTextSmall", "spacingTextBig", "spacingTextHuge" ];
    handler;
    constructor() {
        super();
        this.appendChild(editTextSpacingLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.selectTextSpacingElement = this.querySelector("app-select-edit-value");
        this.selectTextSpacingElement.addEventListener("editSettingTextSpacing", this.handler);
        this.selectTextSpacingElement.setAttribute("data-setting-values", this.textSpacingValues.join(","));
        modeOfUseServiceInstance.getSetting("textSpacing").then((result => {
            this.settingValues = result.values.split(",");
            const currentIndex = this.textSpacingValues.findIndex((i => i === this.settingValues[result.valueSelected]));
            this.selectTextSpacingElement.setAttribute("data-index", currentIndex.toString());
        }));
    }
    setSpacingText=value => {
        let newSettingIndex = this.settingValues.indexOf(value);
        if (newSettingIndex !== -1) {
            modeOfUseServiceInstance.setSettingValue("textSpacing", newSettingIndex, true);
        } else {
            modeOfUseServiceInstance.addSettingCustomValue("textSpacing", 3, value);
        }
        textSpacingServiceInstance.setSpacingText(value);
    };
    createHandler=() => event => {
        switch (event.type) {
          case "editSettingTextSpacing":
            this.setSpacingText(event.detail.newValue);
            break;
        }
    };
}

customElements.define("app-edit-text-spacing", EditTextSpacingComponent);

"use strict";

const editZoomLayout = document.createElement("template");

editZoomLayout.innerHTML = `\n\t<form>\n\t\t<app-select-edit-value data-name="zoom"></app-select-edit-value>\n\t</form>\n`;

class EditZoomComponent extends HTMLElement {
    selectZoomElement=null;
    settingValues=null;
    zoomValues=[ DEFAULT_VALUE, "110", "130", "160", "200", "350", "500" ];
    handler;
    constructor() {
        super();
        this.appendChild(editZoomLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.selectZoomElement = this.querySelector("app-select-edit-value");
        this.selectZoomElement.addEventListener("editSettingZoom", this.handler);
        this.selectZoomElement.setAttribute("data-setting-values", this.zoomValues.join(","));
        modeOfUseServiceInstance.getSetting("zoom").then((result => {
            this.settingValues = result.values.split(",");
            const currentIndex = this.zoomValues.findIndex((i => i === this.settingValues[result.valueSelected]));
            this.selectZoomElement.setAttribute("data-index", currentIndex.toString());
        }));
    }
    setZoom(value) {
        let newSettingIndex = this.settingValues.indexOf(value);
        if (newSettingIndex === -1) {
            modeOfUseServiceInstance.addSettingCustomValue("zoom", 3, value);
        } else {
            modeOfUseServiceInstance.setSettingValue("zoom", newSettingIndex, true);
        }
        zoomServiceInstance.setZoom(value);
    }
    createHandler=() => event => {
        switch (event.type) {
          case "editSettingZoom":
            this.setZoom(event.detail.newValue);
            break;
        }
    };
}

customElements.define("app-edit-zoom", EditZoomComponent);

"use strict";

const editNavigationButtonsComponent = document.createElement("template");

editNavigationButtonsComponent.innerHTML = `\n\t<form class="d-flex flex-column gap-4 text-center">\n\t\t<app-select-edit-value id="${PREFIX}select-button-preset" data-name="buttonSet" data-label="true"></app-select-edit-value>\n\t\t<app-select-edit-value id="${PREFIX}select-pointing-delay" data-name="pointingDelay" data-label="true"></app-select-edit-value>\n\t</form>\n`;

class EditNavigationButtonsComponent extends HTMLElement {
    selectButtonPresetElement=null;
    selectPointingDelayElement=null;
    settingValues=null;
    buttonSetValue="";
    pointingDelayValue="";
    buttonSetValues=[ "buttonSet_navigationButtonsNone", "buttonSet_scrollSet", "buttonSet_navigationSet", "buttonSet_fullSet" ];
    pointingDelayValues=[ `pointingDelay_clicAction`, "pointingDelay_pointingDelay1", "pointingDelay_pointingDelay2", "pointingDelay_pointingDelay3", "pointingDelay_pointingDelay6" ];
    handler;
    constructor() {
        super();
        this.appendChild(editNavigationButtonsComponent.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.selectButtonPresetElement = this.querySelector(`#${PREFIX}select-button-preset`);
        this.selectPointingDelayElement = this.querySelector(`#${PREFIX}select-pointing-delay`);
        this.selectButtonPresetElement.addEventListener("editSettingButtonSet", this.handler);
        this.selectPointingDelayElement.addEventListener("editSettingPointingDelay", this.handler);
        this.selectButtonPresetElement.setAttribute("data-setting-values", this.buttonSetValues.join(","));
        this.selectPointingDelayElement.setAttribute("data-setting-values", this.pointingDelayValues.join(","));
        modeOfUseServiceInstance.getSetting("navigationButtons").then((result => {
            this.settingValues = result.values?.split(",");
            this.buttonSetValue = this.settingValues[result.valueSelected]?.split("_")[0];
            this.pointingDelayValue = this.settingValues[result.valueSelected]?.split("_")[1];
            let searchButtonSetValue = `buttonSet_${this.buttonSetValue}`;
            if (this.buttonSetValue === DEFAULT_VALUE) {
                searchButtonSetValue = "buttonSet_navigationButtonsNone";
            }
            const currentIndexButtonPreset = this.buttonSetValues.findIndex((i => i === searchButtonSetValue));
            const currentIndexPointingDelay = this.pointingDelayValues.findIndex((i => i === `pointingDelay_${this.pointingDelayValue}`));
            this.selectButtonPresetElement.setAttribute("data-index", currentIndexButtonPreset.toString());
            this.selectPointingDelayElement.setAttribute("data-index", currentIndexPointingDelay.toString());
            this.togglePointingDelayVisibility();
        }));
    }
    setNavigationButtons=() => {
        let value = `${this.buttonSetValue}_${this.pointingDelayValue}`;
        if (value === `${DEFAULT_VALUE}_clicAction`) {
            value = DEFAULT_VALUE;
        }
        let newSettingIndex = this.settingValues.indexOf(value);
        if (newSettingIndex !== -1) {
            modeOfUseServiceInstance.setSettingValue("navigationButtons", newSettingIndex, true);
        } else {
            modeOfUseServiceInstance.addSettingCustomValue("navigationButtons", 3, value);
        }
        navigationButtonsServiceInstance.setNavigationButtons(value);
    };
    togglePointingDelayVisibility=() => {
        if (this.buttonSetValue === DEFAULT_VALUE) {
            this.selectPointingDelayElement.style.display = "none";
        } else {
            this.selectPointingDelayElement.style.display = "";
        }
    };
    createHandler=() => event => {
        switch (event.type) {
          case "editSettingButtonSet":
            const btnSetValue = event.detail.newValue.split("_")[1];
            if (btnSetValue === "navigationButtonsNone") {
                this.buttonSetValue = DEFAULT_VALUE;
            } else {
                this.buttonSetValue = btnSetValue;
            }
            this.togglePointingDelayVisibility();
            this.setNavigationButtons();
            break;

          case "editSettingPointingDelay":
            if (event.detail.newValue === DEFAULT_VALUE) {
                this.pointingDelayValue = DEFAULT_VALUE;
            } else {
                this.pointingDelayValue = event.detail.newValue.split("_")[1];
            }
            this.setNavigationButtons();
            break;
        }
    };
}

customElements.define("app-edit-navigation-buttons", EditNavigationButtonsComponent);

"use strict";

const homeLayout = document.createElement("template");

homeLayout.innerHTML = `\n<section class="bg-dark p-3 d-flex align-items-center justify-content-between">\n\t<h2 class="fs-6 m-0"><button id="change-mode-btn" type="button" class="btn btn-secondary bg-dark gap-2 p-0 border-0" data-i18n-title="otherUsagesModes">\n\t\t<span class="visually-hidden" data-i18n="otherUsagesModes"></span>\n\t\t<div class="sc-home__icon-mode bg-body rounded-circle text-body">\n\t\t\t<app-icon data-size="2.5em"></app-icon>\n\t\t</div>\n\t\t<div class="d-flex flex-column align-items-start">\n\t\t\t<span class="text-white" data-i18n="profile"></span>\n\t\t\t<span id="mode-name" class="fs-4 fw-bold text-primary"></span>\n\t\t</div>\n\t</button></h2>\n\t<div class="d-grid gap-3 d-md-block">\n\t\t<button id="pause-btn" type="button" class="btn btn-icon btn-inverse btn-secondary" data-i18n-title="pause">\n\t\t\t<span id="pause-label" class="visually-hidden" data-i18n="pause"></span>\n\t\t\t<app-icon id="pause-icon" data-name="Pause"></app-icon>\n\t\t</button>\n\t</div>\n</section>\n\n<section class="gap-3 p-3">\n\t<div id="pause-info" class="d-none text-center">\n\t\t<div class="d-flex align-items-center justify-content-center gap-2 mb-3">\n\t\t\t<p class="m-0" data-i18n="pauseInfo"></p>\n\t\t\t<app-icon data-name="Pause" class="text-body"></app-icon>\n\t\t</div>\n\t\t<div class="d-flex flex-column align-items-center gap-2">\n\t\t\t<button id="reactivate-btn" type="button" class="rounded-circle btn btn-icon btn-inverse btn-secondary sc-reactivate-btn p-2" data-i18n-title="reactivateConfortPlus">\n\t\t\t\t<app-icon data-name="Play" class="ms-1"></app-icon>\n\t\t\t</button>\n\t\t\t<span class="text-body" data-i18n="reactivateBtn"></span>\n\t\t</div>\n\t</div>\n\t<div id="mode-settings" class="sc-home__settings gap-3">\n\t\t<app-mode></app-mode>\n\t\t<button id="settings-btn" type="button" class="btn btn-secondary" data-i18n-title="openSettingsMode">\n\t\t\t<app-icon class="me-1" data-name="Settings"></app-icon>\n\t\t\t<span data-i18n="othersSettings"></span>\n\t\t</button>\n\t</div>\n</section>\n`;

class HomeComponent extends HTMLElement {
    static observedAttributes=[ "data-modes", "data-custom" ];
    changeModeBtn=null;
    modeSettings=null;
    settingsBtn=null;
    pauseBtn=null;
    reactivateBtn=null;
    pauseLabel=null;
    pauseInfo=null;
    modeName=null;
    modeIcon=null;
    currentMode=null;
    currentModeSettings;
    pauseState=false;
    handler;
    constructor() {
        super();
        this.appendChild(homeLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.changeModeBtn = this.querySelector("#change-mode-btn");
        this.settingsBtn = this.querySelector("#settings-btn");
        this.pauseBtn = this.querySelector("#pause-btn");
        this.reactivateBtn = this.querySelector("#reactivate-btn");
        this.modeSettings = this.querySelector("#mode-settings");
        this.pauseLabel = this.querySelector("#pause-label");
        this.pauseInfo = this.querySelector("#pause-info");
        this.modeName = this.querySelector("#mode-name");
        this.modeIcon = this.querySelector("app-icon");
        this.currentMode = this.querySelector("app-mode");
        this.changeModeBtn?.addEventListener("click", this.handler);
        this.settingsBtn?.addEventListener("click", this.handler);
        this.pauseBtn?.addEventListener("click", this.handler);
        this.reactivateBtn?.addEventListener("click", this.handler);
    }
    disconnectedCallback() {
        this.cleanupModeData();
        this.changeModeBtn?.removeEventListener("click", this.handler);
        this.settingsBtn?.removeEventListener("click", this.handler);
        this.pauseBtn?.removeEventListener("click", this.handler);
        this.reactivateBtn?.removeEventListener("click", this.handler);
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if ("data-modes" === name) {
            let selectedMode = modeOfUseServiceInstance.getSelectedMode(JSON.parse(newValue));
            let selectedModeName = Object.entries(JSON.parse(selectedMode))[0][0];
            this.modeName.innerText = i18nServiceInstance.getMessage(`${selectedModeName}Name`);
            this.modeIcon?.setAttribute("data-name", selectedModeName);
            this.currentModeSettings = JSON.stringify(Object.entries(JSON.parse(selectedMode))[0][1]);
            this.currentMode.setAttribute("data-settings", this.currentModeSettings);
            localStorageServiceInstance.getItem("is-paused").then((isPaused => {
                if (isPaused) {
                    this.setPauseState();
                }
            }));
        }
    }
    createHandler=() => event => {
        if (event.type === "click") {
            switch (event.currentTarget) {
              case this.changeModeBtn:
                this.changeModeButtonEvent();
                break;

              case this.settingsBtn:
                this.settingsButtonEvent();
                break;

              case this.pauseBtn:
              case this.reactivateBtn:
                this.setPauseState();
                break;
            }
        }
    };
    changeModeButtonEvent=() => {
        this.cleanupModeData();
        let clickEvent = new CustomEvent("changeRoute", {
            bubbles: true,
            detail: {
                route: PAGE_MODES
            }
        });
        this.changeModeBtn?.dispatchEvent(clickEvent);
    };
    settingsButtonEvent=() => {
        let clickEvent = new CustomEvent("changeRoute", {
            bubbles: true,
            detail: {
                route: PAGE_SETTINGS
            }
        });
        this.settingsBtn?.dispatchEvent(clickEvent);
    };
    setPauseState=() => {
        this.pauseState = !this.pauseState;
        this.querySelector("#pause-icon").setAttribute("data-name", this.pauseState ? "Play" : "Pause");
        localStorageServiceInstance.setItem("is-paused", this.pauseState);
        if (this.pauseState) {
            pauseServiceInstance.pauseSettings(this.currentModeSettings);
            this.settingsBtn.disabled = true;
            this.changeModeBtn.disabled = true;
            this.pauseBtn.setAttribute("title", i18nServiceInstance.getMessage("play"));
            this.pauseLabel.innerText = i18nServiceInstance.getMessage("play");
            this.pauseInfo.classList.remove("d-none");
            this.modeSettings.classList.add("d-none");
            this.currentMode.setAttribute("data-pause", "true");
        } else {
            pauseServiceInstance.playSettings();
            this.settingsBtn.disabled = false;
            this.changeModeBtn.disabled = false;
            this.pauseBtn.setAttribute("title", i18nServiceInstance.getMessage("pause"));
            this.pauseLabel.innerText = i18nServiceInstance.getMessage("pause");
            this.pauseInfo.classList.add("d-none");
            this.modeSettings.classList.remove("d-none");
            this.currentMode.setAttribute("data-pause", "false");
        }
    };
    cleanupModeData=() => {
        this.modeName.innerText = "";
        this.modeIcon?.removeAttribute("data-name");
        this.currentMode.removeAttribute("data-settings");
        this.currentModeSettings = null;
    };
}

customElements.define("app-home", HomeComponent);

"use strict";

const tmplMode = document.createElement("template");

tmplMode.innerHTML = `\n<div id="mode-content" class="sc-mode__setting-grid gap-2">\n\t<app-font-family class="sc-mode__setting d-none"></app-font-family>\n\t<app-text-size class="sc-mode__setting d-none"></app-text-size>\n\t<app-capital-letters class="sc-mode__setting d-none"></app-capital-letters>\n\t<app-text-spacing class="sc-mode__setting d-none"></app-text-spacing>\n\t<app-reading-guide class="sc-mode__setting d-none"></app-reading-guide>\n\t<app-margin-align class="sc-mode__setting d-none"></app-margin-align>\n\t<app-magnifier class="sc-mode__setting d-none"></app-magnifier>\n\t<app-read-aloud class="sc-mode__setting d-none"></app-read-aloud>\n\t<app-color-read class="sc-mode__setting d-none"></app-color-read>\n\t<app-cursor-aspect class="sc-mode__setting d-none"></app-cursor-aspect>\n\t<app-focus-aspect class="sc-mode__setting d-none"></app-focus-aspect>\n\t<app-color-contrast class="sc-mode__setting d-none"></app-color-contrast>\n\t<app-link-style class="sc-mode__setting d-none"></app-link-style>\n\t<app-clearly-links class="sc-mode__setting d-none"></app-clearly-links>\n\t<app-stop-animations class="sc-mode__setting d-none"></app-stop-animations>\n\t<app-delete-background-images class="sc-mode__setting d-none"></app-delete-background-images>\n\t<app-scroll-aspect class="sc-mode__setting d-none"></app-scroll-aspect>\n\t<app-navigation-buttons class="sc-mode__setting d-none"></app-navigation-buttons>\n\t<app-click-facilite class="sc-mode__setting d-none"></app-click-facilite>\n\t<app-navigation-auto class="sc-mode__setting d-none"></app-navigation-auto>\n\t<app-zoom class="sc-mode__setting d-none"></app-zoom>\n\t<app-reading-page class="sc-mode__setting d-none"></app-reading-page>\n</div>\n`;

class ModeComponent extends HTMLElement {
    static observedAttributes=[ "data-settings", "data-pause" ];
    modeContent=null;
    settingsDictionnary=[];
    constructor() {
        super();
        this.appendChild(tmplMode.content.cloneNode(true));
        this.querySelectorAll(".sc-mode__setting").forEach((element => {
            this.settingsDictionnary.push({
                name: stringServiceInstance.normalizeSettingName(element.tagName),
                element: element.tagName
            });
        }));
    }
    connectedCallback() {
        this.modeContent = this.querySelector("#mode-content");
    }
    disconnectedCallback() {
        this.modeContent.innerHTML = "";
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if ("data-settings" === name && newValue) {
            this.displaySettings(JSON.parse(newValue));
        }
        if ("data-pause" === name) {
            this.disableSettings(newValue === "true");
        }
    }
    displaySettings=settings => {
        let orderedElements = [];
        let othersElements = [];
        settings.forEach((setting => {
            const settingObj = Object.values(setting)[0];
            let settingName = Object.keys(setting)[0];
            let settingRef = this.settingsDictionnary.find((o => o.name === stringServiceInstance.normalizeSettingName(settingName)));
            let settingElement = this.querySelector(settingRef?.element);
            if (settingElement) {
                settingElement.setAttribute("data-values", JSON.stringify(settingObj));
                settingElement.classList.toggle("d-none", !settingObj.isTool);
                settingObj.order ? orderedElements[settingObj.order - 1] = settingElement : othersElements.push(settingElement);
                settingElement.remove();
            }
        }));
        const elementsToDisplay = orderedElements.filter((el => el)).concat(othersElements);
        elementsToDisplay.forEach((element => {
            this.modeContent.appendChild(element);
        }));
    };
    disableSettings=disabled => {
        let elements = this.querySelectorAll(".sc-mode__setting");
        elements.forEach((element => {
            element.querySelector("app-btn-setting").setAttribute("data-disabled", String(disabled));
        }));
    };
}

customElements.define("app-mode", ModeComponent);

"use strict";

const modesLayout = document.createElement("template");

modesLayout.innerHTML = `\n<form class="p-3">\n\t<fieldset class="d-grid gap-2 mb-4 text-body">\n\t\t<legend class="fs-6 fw-normal" data-i18n="chooseModeAndValidate"></legend>\n\t\t<div id="select-mode-zone" class="d-grid gap-1">\n\t\t</div>\n\t</fieldset>\n</form>\n`;

class ModesComponent extends HTMLElement {
    static observedAttributes=[ "data-modes" ];
    selectModeForm=null;
    selectModeZone=null;
    handler;
    constructor() {
        super();
        this.appendChild(modesLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.selectModeForm = this.querySelector("form");
        this.selectModeZone = this.querySelector("#select-mode-zone");
        this.selectModeForm?.addEventListener("submit", this.handler);
    }
    disconnectedCallback() {
        this.selectModeForm?.removeEventListener("submit", this.handler);
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if ("data-modes" === name) {
            this.displayListMode(JSON.parse(newValue));
        }
    }
    displayListMode=json => {
        const listMode = json.modes;
        const selectedMode = json.selectedMode ? json.selectedMode : DEFAULT_MODE;
        let radioModeList = "";
        listMode.forEach((mode => {
            let settingsList = Object.entries(mode)[0][1];
            let disabled = settingsList.length === 0;
            let isChecked = Object.keys(mode)[0] === selectedMode;
            let radioMode = `<app-select-mode data-label="${Object.keys(mode)[0]}" data-checked="${isChecked}" data-active="${json.selectedMode === mode}" data-disabled="${disabled}"></app-select-mode>`;
            radioModeList = radioModeList + radioMode;
        }));
        this.selectModeZone.innerHTML = radioModeList;
    };
    createHandler=() => event => {
        switch (event.type) {
          case "submit":
            this.selectModeFormEvent(event);
            break;
        }
    };
    selectModeFormEvent=event => {
        event.preventDefault();
        const selectedModeName = this.querySelector("input:checked").value;
        modeOfUseServiceInstance.setSelectedMode(selectedModeName);
        localStorageServiceInstance.setItem("current-category", null);
        let clickEvent = new CustomEvent("changeRoute", {
            bubbles: true,
            detail: {
                route: PAGE_HOME,
                mode: selectedModeName
            }
        });
        this.dispatchEvent(clickEvent);
    };
}

customElements.define("app-modes", ModesComponent);

"use strict";

const settingsLayout = document.createElement("template");

settingsLayout.innerHTML = `\n\t<section class="accordion mb-2">\n\t\t<app-text class="c-settings__category accordion-item"></app-text>\n\t\t<app-layout class="c-settings__category accordion-item"></app-layout>\n\t\t<app-sound class="c-settings__category accordion-item"></app-sound>\n\t\t<app-navigation class="c-settings__category accordion-item"></app-navigation>\n\t\t<div class="border-top border-light border-1"></div>\n\t</section>\n\n\t<div class="p-3">\n\t\t<button id="${PREFIX}reset-mode" type="button" class="btn btn-secondary w-100" data-i18n="resetThisMode" data-i18n-title="resetThisModeTitle"></button>\n\t</div>\n\t<p class="px-3 small text-muted">\n\t\t<a href="https://confort-plus.orange.com/#footer" id="${PREFIX}about-link"></a>.\n\t</p>\n`;

class SettingsComponent extends HTMLElement {
    static observedAttributes=[ "data-modes" ];
    resetModeElement=null;
    aboutLinkElement=null;
    selectedMode="";
    handler;
    constructor() {
        super();
        this.appendChild(settingsLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.aboutLinkElement = this.querySelector(`#${PREFIX}about-link`);
        this.aboutLinkElement.innerText = i18nServiceInstance.getMessage("aboutLink", [ VERSION ]);
        this.resetModeElement = this.querySelector(`#${PREFIX}reset-mode`);
        this.resetModeElement.addEventListener("click", this.handler);
        this.addEventListener("collapsedCategory", this.handler);
    }
    disconnectedCallback() {
        this.removeEventListener("collapsedCategory", this.handler);
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if ("data-modes" === name) {
            this.openOrHideCategories(newValue);
            this.selectedMode = JSON.parse(newValue).selectedMode;
            let mode = modeOfUseServiceInstance.getSelectedMode(JSON.parse(newValue));
            let elements = this.querySelectorAll(".c-settings__category");
            const settings = Object.entries(JSON.parse(mode))[0][1];
            elements.forEach((element => {
                element.setAttribute("data-settings", JSON.stringify(settings));
            }));
        }
    }
    openOrHideCategories=mode => {
        categoriesServiceInstance.openMainCategory(JSON.parse(mode).selectedMode).then((result => {
            result.forEach((accordion => {
                this.querySelector(accordion.name).setAttribute("data-open", (!accordion.open).toString());
            }));
        }));
    };
    createHandler=() => event => {
        switch (event.type) {
          case "collapsedCategory":
            categoriesServiceInstance.settingAccordions.forEach((accordion => {
                this.querySelector(accordion.name).setAttribute("data-open", (!accordion.open).toString());
            }));
            break;

          case "click":
            modeOfUseServiceInstance.setSelectedMode(this.selectedMode);
            break;
        }
    };
}

customElements.define("app-settings", SettingsComponent);

"use strict";

class AbstractCategory extends HTMLElement {
    static observedAttributes=[ "data-settings", "data-open" ];
    btnAccordion=null;
    accordionContainer=null;
    settingsContainer=null;
    btnMoreSettings=null;
    settingsDictionnary=[];
    settingsElements=[];
    displayAllSettings=false;
    CLASS_NAME_SHOW="show";
    CLASS_NAME_COLLAPSED="collapsed";
    _triggerArray=[];
    handler;
    constructor() {
        super();
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.btnAccordion = this.querySelector("button.accordion-button");
        this.accordionContainer = this.querySelector("div.accordion-collapse");
        this.settingsContainer = this.querySelector(".c-category__settings-container");
        this.btnMoreSettings = this.querySelector(".c-category__btn-more");
        this.querySelectorAll(".c-category__setting").forEach((element => {
            this.settingsDictionnary.push({
                name: stringServiceInstance.normalizeSettingName(element.tagName),
                element: element.tagName
            });
            this.settingsElements.push(this.querySelector(element.tagName));
        }));
        this._triggerArray.push(this.btnAccordion);
        this.btnAccordion?.addEventListener("click", this.handler);
        this.btnMoreSettings?.addEventListener("click", this.handler);
    }
    disconnectedCallback() {
        this.btnAccordion?.removeEventListener("click", this.handler);
        this.btnMoreSettings?.removeEventListener("click", this.handler);
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if ("data-settings" === name) {
            this.displaySettings(JSON.parse(newValue));
        }
        if ("data-open" === name) {
            this.addAriaAndCollapsedClass(this._triggerArray, JSON.parse(newValue));
        }
    }
    addAriaAndCollapsedClass=(triggerArray, isOpen) => {
        if (!triggerArray.length) {
            return;
        }
        for (const element of triggerArray) {
            this.accordionContainer?.classList.toggle(this.CLASS_NAME_SHOW, !isOpen);
            element?.classList.toggle(this.CLASS_NAME_COLLAPSED, isOpen);
            element?.setAttribute("aria-expanded", String(isOpen));
        }
    };
    displaySettings=settings => {
        if (!this.displayAllSettings) {
            this.settingsElements.forEach((element => {
                element.removeAttribute("data-default-setting");
                element.classList.add("d-none");
            }));
        }
        let nbActifSetting = 0;
        settings.forEach((setting => {
            let settingObj = this.settingsDictionnary.find((o => o.name === stringServiceInstance.normalizeSettingName(Object.keys(setting)[0])));
            if (settingObj) {
                nbActifSetting++;
                let settingElement = this.querySelector(settingObj?.element);
                settingElement?.setAttribute("data-values", JSON.stringify(Object.entries(setting)[0][1]));
                settingElement?.setAttribute("data-default-setting", "true");
                settingElement?.classList.remove("d-none");
            }
        }));
        if (nbActifSetting === 0 || nbActifSetting === this.settingsDictionnary.length) {
            this.settingsElements.forEach((element => {
                element.classList.remove("d-none");
            }));
            this.btnMoreSettings?.classList.add("d-none");
        }
    };
    displayOrHideOthersSettings=() => {
        this.displayAllSettings = !this.displayAllSettings;
        this.settingsElements.forEach((element => {
            if (!element.hasAttribute("data-default-setting")) {
                element.classList.toggle("d-none");
            }
        }));
        if (this.displayAllSettings) {
            this.btnMoreSettings.innerText = i18nServiceInstance.getMessage("lessSettings");
        } else {
            this.btnMoreSettings.innerText = i18nServiceInstance.getMessage("moreSettings");
        }
    };
    createHandler=() => event => {
        if (event.type === "click") {
            if (event.currentTarget === this.btnAccordion || this.btnAccordion.contains(event.currentTarget)) {
                categoriesServiceInstance.openCategory(this.tagName);
                let clickCollapsedEvent = new CustomEvent("collapsedCategory", {
                    bubbles: true
                });
                this.btnAccordion?.dispatchEvent(clickCollapsedEvent);
            } else if (event.currentTarget === this.btnMoreSettings) {
                this.displayOrHideOthersSettings();
            }
        }
    };
}

"use strict";

const tmplLayout = document.createElement("template");

tmplLayout.innerHTML = `\n\t<div class="accordion-header">\n\t\t<button class="accordion-button collapsed gap-2 fs-4 px-3" type="button" aria-expanded="false" aria-controls="category-layout">\n\t\t\t<app-icon data-name="Affichage" data-size="2em"></app-icon>\n\t\t\t<span data-i18n="layout"></span>\n\t\t</button>\n\t</div>\n\t<div class="accordion-collapse collapse" id="category-layout">\n\t\t<div class="accordion-body px-3">\n\t\t\t<div class="d-flex flex-column gap-2">\n\t\t\t\t<app-zoom class="c-category__setting" data-can-edit="true"></app-zoom>\n\t\t\t\t<app-magnifier class="c-category__setting" data-can-edit="true"></app-magnifier>\n\t\t\t\t<app-color-contrast class="c-category__setting" data-can-edit="true"></app-color-contrast>\n\t\t\t\t<app-link-style class="c-category__setting" data-can-edit="true"></app-link-style>\n\t\t\t\t<app-clearly-links class="c-category__setting" data-can-edit="true"></app-clearly-links>\n\t\t\t\t<app-cursor-aspect class="c-category__setting" data-can-edit="true"></app-cursor-aspect>\n\t\t\t\t<app-focus-aspect class="c-category__setting" data-can-edit="true"></app-focus-aspect>\n\t\t\t\t<app-scroll-aspect class="c-category__setting" data-can-edit="true"></app-scroll-aspect>\n\t\t\t\t<app-stop-animations class="c-category__setting" data-can-edit="true"></app-stop-animations>\n\t\t\t\t<app-delete-background-images class="c-category__setting" data-can-edit="true"></app-delete-background-images>\n\t\t\t</div>\n\t\t\t<button class="c-category__btn-more btn btn-tertiary mt-3" type="button" data-i18n="moreSettings"></button>\n\t\t</div>\n\t</div>\n`;

class LayoutComponent extends AbstractCategory {
    constructor() {
        super();
        this.appendChild(tmplLayout.content.cloneNode(true));
    }
}

customElements.define("app-layout", LayoutComponent);

"use strict";

const tmplNavigation = document.createElement("template");

tmplNavigation.innerHTML = `\n\t<div class="accordion-header">\n\t\t<button class="accordion-button collapsed gap-2 fs-4 px-3" type="button" aria-expanded="false" aria-controls="category-navigation">\n\t\t\t<app-icon data-name="Navigation" data-size="2em"></app-icon>\n\t\t\t<span data-i18n="navigation"></span>\n\t\t</button>\n\t</div>\n\t<div class="accordion-collapse collapse" id="category-navigation">\n\t\t<div class="accordion-body px-3">\n\t\t\t<div class="d-flex flex-column gap-2">\n\t\t\t\t<app-navigation-buttons class="c-category__setting" data-can-edit="true"></app-navigation-buttons>\n\t\t\t\t<app-click-facilite class="c-category__setting" data-can-edit="true"></app-click-facilite>\n\t\t\t\t<app-clearly-links class="c-category__setting" data-can-edit="true"></app-clearly-links>\n\t\t\t\t<app-link-style class="c-category__setting" data-can-edit="true"></app-link-style>\n\t\t\t\t<app-navigation-auto class="c-category__setting" data-can-edit="true"></app-navigation-auto>\n\t\t\t</div>\n\t\t\t<button class="c-category__btn-more btn btn-tertiary mt-3" type="button" data-i18n="moreSettings"></button>\n\t\t</div>\n\t</div>\n`;

class NavigationComponent extends AbstractCategory {
    constructor() {
        super();
        this.appendChild(tmplNavigation.content.cloneNode(true));
    }
}

customElements.define("app-navigation", NavigationComponent);

"use strict";

const tmplSound = document.createElement("template");

tmplSound.innerHTML = `\n\t<div class="accordion-header">\n\t\t<button class="accordion-button collapsed gap-2 fs-4 px-3" type="button" aria-expanded="false" aria-controls="category-sound">\n\t\t\t<app-icon data-name="Audio" data-size="2em"></app-icon>\n\t\t\t<span data-i18n="audio"></span>\n\t\t</button>\n\t</div>\n\t<div class="accordion-collapse collapse" id="category-sound">\n\t\t<div class="accordion-body px-3">\n\t\t\t<div class="d-flex flex-column gap-2">\n\t\t\t\t<app-read-aloud class="c-category__setting" data-can-edit="true"></app-read-aloud>\n\t\t\t</div>\n\t\t\t<button class="c-category__btn-more btn btn-tertiary mt-3" type="button" data-i18n="moreSettings"></button>\n\t\t</div>\n\t</div>\n`;

class SoundComponent extends AbstractCategory {
    constructor() {
        super();
        this.appendChild(tmplSound.content.cloneNode(true));
    }
}

customElements.define("app-sound", SoundComponent);

"use strict";

const tmplText = document.createElement("template");

tmplText.innerHTML = `\n\t<div class="accordion-header">\n\t\t<button class="accordion-button collapsed gap-2 fs-4 px-3" type="button" aria-expanded="false" aria-controls="category-text">\n\t\t\t<app-icon data-name="Text" data-size="2em"></app-icon>\n\t\t\t<span data-i18n="text"></span>\n\t\t</button>\n\t</div>\n\t<div class="accordion-collapse collapse" id="category-text">\n\t\t<div class="accordion-body px-3">\n\t\t\t<div class="d-flex flex-column gap-2">\n\t\t\t\t<app-reading-page class="c-category__setting" data-can-edit="true"></app-reading-page>\n\t\t\t\t<app-reading-guide class="c-category__setting" data-can-edit="true"></app-reading-guide>\n\t\t\t\t<app-text-size class="c-category__setting" data-can-edit="true"></app-text-size>\n\t\t\t\t<app-font-family class="c-category__setting" data-can-edit="true"></app-font-family>\n\t\t\t\t<app-capital-letters class="c-category__setting" data-can-edit="true"></app-capital-letters>\n\t\t\t\t<app-margin-align class="c-category__setting" data-can-edit="true"></app-margin-align>\n\t\t\t\t<app-text-spacing class="c-category__setting" data-can-edit="true"></app-text-spacing>\n\t\t\t\t<app-color-contrast class="c-category__setting" data-can-edit="true"></app-color-contrast>\n\t\t\t\t<app-read-aloud class="c-category__setting" data-can-edit="true"></app-read-aloud>\n\t\t\t\t<app-color-read class="c-category__setting" data-can-edit="true"></app-color-read>\n\t\t\t</div>\n\t\t\t<button class="c-category__btn-more btn btn-tertiary mt-3" type="button" data-i18n="moreSettings"></button>\n\t\t</div>\n\t</div>\n`;

class TextComponent extends AbstractCategory {
    constructor() {
        super();
        this.appendChild(tmplText.content.cloneNode(true));
    }
}

customElements.define("app-text", TextComponent);

"use strict";

const tmplToolbar = document.createElement("template");

tmplToolbar.innerHTML = `\n<app-header id="header"></app-header>\n`;

class ToolbarComponent extends HTMLElement {
    header=null;
    json;
    defaultJson;
    handler;
    state;
    constructor() {
        super();
        this.appendChild(tmplToolbar.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.header = this.querySelector("#header");
        this.state = this.parentNode.parentNode.host.getAttribute("data-state");
        filesServiceInstance.getJSONFile("modes-of-use").then((result => {
            this.defaultJson = result;
            localStorageServiceInstance.getItem(JSON_NAME).then((result => {
                if (result && Object.keys(result).length !== 0 && result.version === this.defaultJson.version) {
                    this.json = result;
                } else {
                    this.json = this.defaultJson;
                    localStorageServiceInstance.setItem(JSON_NAME, this.defaultJson);
                }
                this.initCurrentMode(this.state === "restored");
            }));
        }));
        window.addEventListener(`storage-${JSON_NAME}`, this.handler);
        this.addEventListener("changeRoute", this.handler);
    }
    initCurrentMode=(shouldLoad = false) => {
        if (this.json.selectedMode) {
            routeServiceInstance.initPages(this, shouldLoad).then((result => {
                if (result) {
                    this.setCurrentPage(result);
                }
            }));
        } else {
            routeServiceInstance.navigate(PAGE_MODES, false, this);
            setTimeout((() => {
                this.querySelector("app-modes")?.setAttribute("data-modes", JSON.stringify(this.json));
            }));
        }
    };
    setCurrentPage=page => {
        setTimeout((() => {
            let currentPage = this.querySelector(`app-${page}`);
            if (currentPage) {
                currentPage?.setAttribute("data-modes", JSON.stringify(this.json));
                if (page === PAGE_EDIT_SETTING) {
                    localStorageServiceInstance.getItem("current-setting").then((result => {
                        if (result) {
                            const editSettingElement = this.querySelector(`app-${PAGE_EDIT_SETTING}`);
                            editSettingElement?.setAttribute("data-setting", result);
                        }
                    }));
                }
            }
        }));
    };
    createHandler=() => event => {
        switch (event.type) {
          case "changeRoute":
            this.changeRouteEvent(event);
            break;

          case `storage-${JSON_NAME}`:
            this.storageEvent();
            break;
        }
    };
    changeRouteEvent=event => {
        let newRoute = event.detail.route;
        this.header?.focus();
        if (event.detail.mode) {
            this.json.selectedMode = event.detail.mode;
            this.querySelector(`app-${PAGE_HOME}`)?.focus();
        }
        routeServiceInstance.navigate(newRoute, false, this);
        this.setCurrentPage(newRoute);
        if (event.detail.setting) {
            const editSettingElement = this.querySelector(`app-${PAGE_EDIT_SETTING}`);
            editSettingElement?.setAttribute("data-setting", event.detail.setting);
        }
    };
    storageEvent=() => {
        localStorageServiceInstance.getItem(JSON_NAME).then((result => {
            this.json = result;
            this.setCurrentPage(routeServiceInstance.currentRoute);
        }));
    };
}

customElements.define("app-toolbar", ToolbarComponent);

"use strict";

const appRootElt = document.createElement(APP_NAME);

document.body.prepend(appRootElt);