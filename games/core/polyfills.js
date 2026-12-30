// Small fallbacks for older phones (iOS before 15.4 lacks these). Loaded first by the app.
if (!Object.hasOwn) Object.hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
if (!Array.prototype.at) {
  Object.defineProperty(Array.prototype, 'at', { configurable: true, writable: true,
    value(i) { i = Math.trunc(i) || 0; if (i < 0) i += this.length; return this[i]; } });
}
if (!globalThis.structuredClone) globalThis.structuredClone = v => (v === undefined ? v : JSON.parse(JSON.stringify(v)));
