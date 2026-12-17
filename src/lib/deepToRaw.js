import { toRaw, isProxy } from 'vue';

// Recursively unwrap Vue reactive Proxies while preserving function references.
// Required for Chart.js's scriptable-option resolver (used by chartjs-plugin-annotation),
// which calls `.setContext()` on user options — that method only attaches when Chart.js
// wraps a plain JS object, never a Proxy. RawObject strips the WeWeb-level Proxy, but
// Vue 3 component reactivity re-wraps nested objects when read through `this.content`.
// See docs/pitfalls.md § 2.
//
// Keys and values are read through the Proxy (not its raw target) so that a computed calling
// this tracks every nested value: a change deep inside `content.data` (one dataset's values)
// must recompute `chartData`, else the `content.data` deep watcher pushes the stale copy.
export function deepToRaw(value, seen = new WeakSet()) {
    if (Array.isArray(value)) return value.map(item => deepToRaw(item, seen));
    if (value !== null && typeof value === 'object') {
        const raw = isProxy(value) ? toRaw(value) : value;
        if (seen.has(raw)) return raw;
        seen.add(raw);
        const out = {};
        for (const key of Object.keys(value)) out[key] = deepToRaw(value[key], seen);
        return out;
    }
    return value;
}
