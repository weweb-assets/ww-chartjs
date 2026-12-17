import { describe, it, expect, vi, afterEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import { reactive, nextTick } from 'vue';
import { Chart } from 'chart.js';
import WwElement from '../../src/wwElement.vue';

const base = () => ({
    type: 'bar',
    data: { labels: ['A', 'B', 'C'], datasets: [{ label: 'Units', data: [3, 5, 2] }] },
    options: {},
});

afterEach(() => vi.restoreAllMocks());

describe.each([[true, 'nested'], [false, 'nested'], [true, 'replace'], [false, 'replace']])('data update (editing=%s, %s)', (isEditing, mode) => {
    it('updates the same chart in place, without error', async () => {
        const warn = vi.spyOn(console, 'warn');
        const error = vi.spyOn(console, 'error');
        const content = reactive(base());
        const wrapper = mount(WwElement, { props: { uid: 'u', content, wwEditorState: { isEditing } }, attachTo: document.body });
        await flushPromises();
        const chart = Chart.getChart(wrapper.element.querySelector('canvas'));
        expect(chart).toBeTruthy();
        for (let i = 0; i < 3; i++) {
            if (mode === 'nested') content.data.datasets[0].data = [i, i + 1, i + 2];
            else content.data = { labels: ['A', 'B', 'C'], datasets: [{ label: 'Units', data: [i, i + 1, i + 2] }] };
            await nextTick();
            await flushPromises();
        }
        content.options = { scales: { y: { beginAtZero: true } } };
        await nextTick(); await flushPromises();
        const after = Chart.getChart(wrapper.element.querySelector('canvas'));
        expect(after).toBe(chart);
        expect(after.data.datasets[0].data).toEqual([2, 3, 4]);
        expect(warn).not.toHaveBeenCalled();
        expect(error).not.toHaveBeenCalled();
        wrapper.unmount();
    });
});
