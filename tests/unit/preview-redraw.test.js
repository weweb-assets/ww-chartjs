import { describe, it, expect, vi, afterEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import { reactive, nextTick } from 'vue';
import { Chart, animator } from 'chart.js';
import WwElement from '../../src/wwElement.vue';

afterEach(() => vi.restoreAllMocks());

const frame = () => new Promise((resolve) => setTimeout(resolve, 40));

describe('chart in the editor preview (animations on)', () => {
    // In Preview the chart animates. An update that failed used to destroy the chart through its Vue Proxy, leaving
    // the raw chart in Chart.js's shared animator with no canvas context: the animator threw on every frame and
    // nothing was drawn anymore (WW-6134).
    it('keeps drawing after data and theme-driven updates', async () => {
        const warn = vi.spyOn(console, 'warn');
        const content = reactive({
            type: 'bar',
            data: { labels: ['A', 'B', 'C'], datasets: [{ label: 'Units', data: [3, 5, 2] }] },
            options: {},
        });
        const wrapper = mount(WwElement, { props: { uid: 'preview', content, wwEditorState: { isEditing: false } }, attachTo: document.body });
        await flushPromises();
        const chart = Chart.getChart(wrapper.element.querySelector('canvas'));
        expect(chart.ctx).toBeTruthy();

        content.data = { labels: ['A', 'B', 'C'], datasets: [{ label: 'Units', data: [7, 1, 4] }] };
        await nextTick();
        await frame();

        const live = Chart.getChart(wrapper.element.querySelector('canvas'));
        expect(live).toBe(chart);
        expect(live.data.datasets[0].data).toEqual([7, 1, 4]);
        for (const animated of animator._charts.keys()) expect(animated.ctx).toBeTruthy();
        expect(warn).not.toHaveBeenCalled();
        wrapper.unmount();
    });
});
