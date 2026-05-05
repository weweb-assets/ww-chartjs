export default {
    editor: {
        label: { en: 'Chart.js' },
        icon: 'chart-bar',
    },
    triggerEvents: [
        {
            name: 'chart:click',
            label: { en: 'On chart click' },
            event: {
                position: { x: 0, y: 0 },
                points: [{ datasetLabel: '', label: '', value: 0, index: 0, datasetIndex: 0 }],
                dataX: null,
                dataY: null,
            },
        },
        {
            name: 'chart:hover',
            label: { en: 'On chart hover' },
            event: {
                position: { x: 0, y: 0 },
                points: [{ datasetLabel: '', label: '', value: 0, index: 0, datasetIndex: 0 }],
                dataX: null,
                dataY: null,
            },
        },
        {
            name: 'chart:ready',
            label: { en: 'On chart ready' },
            event: {},
        },
    ],
    properties: {
        type: {
            label: { en: 'Chart type' },
            type: 'TextSelect',
            section: 'settings',
            options: {
                options: [
                    { value: 'bar', label: 'Bar' },
                    { value: 'line', label: 'Line' },
                    { value: 'pie', label: 'Pie' },
                    { value: 'doughnut', label: 'Doughnut' },
                    { value: 'radar', label: 'Radar' },
                    { value: 'polarArea', label: 'Polar area' },
                    { value: 'scatter', label: 'Scatter' },
                    { value: 'bubble', label: 'Bubble' },
                ],
            },
            defaultValue: 'bar',
            bindable: true,
            /* wwEditor:start */
            bindingValidation: {
                type: 'string',
                tooltip: 'Valid values: bar | line | pie | doughnut | radar | polarArea | scatter | bubble. ⚠ scatter requires {x,y} point objects in datasets[].data; bubble requires {x,y,r}. Other types accept primitive numbers + labels.',
            },
            propertyHelp:
                'Maps to Chart.js `config.type`. ⚠ scatter / bubble require object-shaped data points ({x,y} or {x,y,r}) — switching to them with primitive number data will render blank. See README "Switching chart types at runtime" and https://www.chartjs.org/docs/latest/charts/',
            /* wwEditor:end */
        },
        data: {
            label: { en: 'Data' },
            type: 'RawObject',
            section: 'settings',
            options: {
                placeholder: '{ labels: [...], datasets: [...] }',
            },
            bindable: true,
            defaultValue: {
                labels: ['January', 'February', 'March', 'April', 'May', 'June'],
                datasets: [
                    {
                        label: 'Sales',
                        data: [12, 19, 3, 5, 2, 3],
                        backgroundColor: '#3b82f6',
                        borderColor: '#1d4ed8',
                        borderWidth: 1,
                    },
                ],
            },
            /* wwEditor:start */
            bindingValidation: {
                type: 'object',
                tooltip: 'Object matching Chart.js `config.data`: `{ labels: [...], datasets: [...] }`. Most portable shape across types: datasets[].data = [{x, y}, ...]. ⚠ For pie/doughnut/polarArea, set `backgroundColor` to an array (one color per slice).',
            },
            propertyHelp:
                'Bind to a Chart.js `config.data` object — paste any docs snippet directly into the formula. Most portable shape: datasets[].data as [{x, y}, ...]. Docs: https://www.chartjs.org/docs/latest/general/data-structures.html',
            /* wwEditor:end */
        },
        options: {
            label: { en: 'Options' },
            type: 'RawObject',
            section: 'settings',
            options: {
                placeholder: '{ scales: {...}, plugins: {...}, animation: {...} }',
            },
            bindable: true,
            defaultValue: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: true, position: 'top' },
                    title: { display: false, text: '' },
                },
            },
            /* wwEditor:start */
            bindingValidation: {
                type: 'object',
                tooltip: 'Object matching Chart.js `config.options` (scales, plugins, animation, etc.). Keys that don\'t apply to the current chart type are silently ignored.',
            },
            propertyHelp:
                'Bind to a Chart.js `config.options` object. `responsive: true` and `maintainAspectRatio: false` are merged in by default so the chart fills the element. Animations are forced off in editor mode. Docs: https://www.chartjs.org/docs/latest/configuration/',
            /* wwEditor:end */
        },
        enableDatalabels: {
            label: { en: 'Enable datalabels plugin' },
            type: 'OnOff',
            section: 'settings',
            defaultValue: false,
            bindable: true,
            /* wwEditor:start */
            bindingValidation: {
                type: 'boolean',
                tooltip: 'true | false',
            },
            propertyHelp:
                'Registers chartjs-plugin-datalabels for this chart. Configure via `options.plugins.datalabels`. Docs: https://chartjs-plugin-datalabels.netlify.app/',
            /* wwEditor:end */
        },
        enableAnnotation: {
            label: { en: 'Enable annotation plugin' },
            type: 'OnOff',
            section: 'settings',
            defaultValue: false,
            bindable: true,
            /* wwEditor:start */
            bindingValidation: {
                type: 'boolean',
                tooltip: 'true | false',
            },
            propertyHelp:
                'Registers chartjs-plugin-annotation for this chart. Configure via `options.plugins.annotation`. Docs: https://www.chartjs.org/chartjs-plugin-annotation/',
            /* wwEditor:end */
        },
        enableZoom: {
            label: { en: 'Enable zoom plugin' },
            type: 'OnOff',
            section: 'settings',
            defaultValue: false,
            bindable: true,
            /* wwEditor:start */
            bindingValidation: {
                type: 'boolean',
                tooltip: 'true | false',
            },
            propertyHelp:
                'Registers chartjs-plugin-zoom for this chart. Configure via `options.plugins.zoom`. Docs: https://www.chartjs.org/chartjs-plugin-zoom/',
            /* wwEditor:end */
        },
    },
};
