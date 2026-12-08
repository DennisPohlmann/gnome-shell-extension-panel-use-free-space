import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

import {computeLayout} from '../layout.js';

// Same transform as pack.sh uses for the GNOME 42-44 build.
const legacySource = readFileSync(new URL('../layout.js', import.meta.url), 'utf8')
    .replace(/^export function/m, 'function');
const legacy = {};
vm.runInNewContext(legacySource, legacy);

for (const [build, fn] of [['esm', computeLayout], ['legacy', legacy.computeLayout]]) {
    // structuredClone: results from the vm context have foreign prototypes
    const layout = (...args) => structuredClone(fn(...args));

    test(`${build}: enough room: center stays centered`, () => {
        assert.deepEqual(layout(1000, 100, 200, 100), {
            left: [0, 100], center: [400, 600], right: [900, 1000],
        });
    });

    test(`${build}: wide right side: center moves left`, () => {
        assert.deepEqual(layout(1000, 100, 200, 500), {
            left: [0, 100], center: [300, 500], right: [500, 1000],
        });
    });

    test(`${build}: center wider than bar: center clamped, sides get nothing`, () => {
        assert.deepEqual(layout(100, 50, 300, 50), {
            left: [0, 0], center: [0, 100], right: [100, 100],
        });
    });

    test(`${build}: centerOffset shifts the ideal center position`, () => {
        assert.deepEqual(layout(1000, 100, 200, 100, 20).center, [410, 610]);
    });
}
