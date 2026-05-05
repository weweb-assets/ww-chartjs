# ww-chartjs

A unified Chart.js custom element for WeWeb. The props mirror the [Chart.js config object](https://www.chartjs.org/docs/latest/configuration/) 1:1, so you can paste examples straight from the [Chart.js docs](https://www.chartjs.org/docs/latest/) into the bindings.

## Quick start

```bash
npm i
npm run serve -- port=8080         # add the custom element via WeWeb editor's developer popup
npm run build -- name=ww-chartjs type=wwobject
```

## Props

| Prop | Type | Maps to Chart.js |
|---|---|---|
| `type` | dropdown | `config.type` |
| `data` | bindable object | `config.data` — `{ labels, datasets }` |
| `options` | bindable object | `config.options` |
| `enableDatalabels` | toggle | registers [chartjs-plugin-datalabels](https://chartjs-plugin-datalabels.netlify.app/) |
| `enableAnnotation` | toggle | registers [chartjs-plugin-annotation](https://www.chartjs.org/chartjs-plugin-annotation/) |
| `enableZoom` | toggle | registers [chartjs-plugin-zoom](https://www.chartjs.org/chartjs-plugin-zoom/) |

The `chartjs-adapter-date-fns` adapter is always loaded, so `options.scales.x = { type: 'time' }` works out of the box.

## Triggers

| Event | Payload |
|---|---|
| `chart:click` | `{ position, points, dataX, dataY }` (`dataX`/`dataY` only when scales exist) |
| `chart:hover` | same shape; fires on hover with non-empty `points` |
| `chart:ready` | `{}` — fires after the first render |

## Internal variables

- `lastClickedPoint` — last `{ datasetLabel, label, value, datasetIndex, index }` from `chart:click`
- `isReady` — boolean, true after first render

## Data shape best practices

Chart.js accepts several shapes for `datasets[].data`. Each chart type only accepts a subset.

| Shape | Example | Works for |
|---|---|---|
| **Primitive numbers** | `[12, 19, 3]` + root `labels: [...]` | `bar`, `line`, `radar`, `pie`, `doughnut`, `polarArea` |
| **`{x, y}` points** | `[{x: 1, y: 10}, ...]` | `bar`, `line`, **`scatter`** |
| **`{x, y, r}` points** | `[{x: 1, y: 10, r: 5}]` | **`bubble`** only |

**Most portable shape**: `[{x, y}]` — works for bar, line, scatter, and (with `labels`) pie/doughnut/radar/polarArea.

### Recommended default

```js
{
  labels: ['A', 'B', 'C'],
  datasets: [
    {
      label: 'Series 1',
      data: [{ x: 'A', y: 10 }, { x: 'B', y: 20 }, { x: 'C', y: 15 }],
      backgroundColor: ['#3b82f6', '#10b981', '#f59e0b'], // array → works for pie/doughnut too
      borderColor: '#1d4ed8'
    }
  ]
}
```

## Switching chart types at runtime

If you bind `data` once and change `type` later, here's what happens:

| Switch from → to | Outcome |
|---|---|
| bar / line / radar → pie / doughnut / polarArea | **Renders, but all slices same color** unless `backgroundColor` is an array (one per slice) |
| bar / line → **scatter** | **Blank render** if data is primitive numbers — scatter needs `{x, y}` objects |
| bar / line → **bubble** | **Blank render** — bubble needs `{x, y, r}` |
| scatter → bar / line | Mostly fine — bar/line can read `point.y` |
| any → any in the same compatibility group | Fine |

`options` is forgiving — keys that don't apply to a type are silently ignored (`cutout` on bar, `indexAxis` on pie, etc.).

**Two gotchas:**
- `options.scales.x.type: 'category'` (the bar default) won't work on `scatter` — switch to `'linear'`.
- The `chart:click` event's `dataX` / `dataY` are `null` for charts without scales (pie, doughnut, radar, polarArea).

### Tip: build a single dataset that survives type changes

```js
{
  labels: ['Jan', 'Feb', 'Mar'],
  datasets: [{
    label: 'Sales',
    data: [{ x: 'Jan', y: 10 }, { x: 'Feb', y: 20 }, { x: 'Mar', y: 15 }],
    backgroundColor: ['#3b82f6', '#10b981', '#f59e0b'],
    borderColor: '#3b82f6'
  }]
}
```

This works for: bar, line, pie, doughnut, polarArea, radar, scatter. Only bubble needs `r` added.

## Examples

Per-chart-type pasteable examples live in the project conversation history; copy any of them into the `data` formula. Reference: [Chart.js samples](https://www.chartjs.org/docs/latest/samples/).

## Plugin examples

**Datalabels** (`enableDatalabels: true`) — `options`:
```json
{ "plugins": { "datalabels": { "color": "#fff", "font": { "weight": "bold" } } } }
```

**Annotation** (`enableAnnotation: true`) — threshold line on bar/line/scatter — `options`:
```json
{
  "plugins": {
    "annotation": {
      "annotations": {
        "target": { "type": "line", "yMin": 15, "yMax": 15, "borderColor": "#ef4444", "borderWidth": 2 }
      }
    }
  }
}
```

**Zoom** (`enableZoom: true`) — `options`:
```json
{
  "plugins": {
    "zoom": {
      "pan": { "enabled": true, "mode": "xy" },
      "zoom": { "wheel": { "enabled": true }, "pinch": { "enabled": true }, "mode": "xy" }
    }
  }
}
```

## Editor-mode behavior

In the WeWeb editor, animations are forced off (`animation: false`) to prevent a Chart.js singleton-Animator race during rapid prop updates. In published pages, animations work per Chart.js defaults.

## Resources

- [Chart.js docs](https://www.chartjs.org/docs/latest/)
- [Chart.js data structures](https://www.chartjs.org/docs/latest/general/data-structures.html)
- [Chart.js configuration](https://www.chartjs.org/docs/latest/configuration/)
- [Chart.js samples](https://www.chartjs.org/docs/latest/samples/)
