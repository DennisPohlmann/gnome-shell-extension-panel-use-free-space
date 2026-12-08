import {test} from 'node:test';
import assert from 'node:assert/strict';

import {computeLayout} from '../layout.js';

test('enough room: center stays centered', () => {
    assert.deepEqual(computeLayout(1000, 100, 200, 100), {
        left: [0, 100], center: [400, 600], right: [900, 1000],
    });
});

test('wide right side: center moves left', () => {
    assert.deepEqual(computeLayout(1000, 100, 200, 500), {
        left: [0, 100], center: [300, 500], right: [500, 1000],
    });
});

test('center wider than bar: center clamped, sides get nothing', () => {
    assert.deepEqual(computeLayout(100, 50, 300, 50), {
        left: [0, 0], center: [0, 100], right: [100, 100],
    });
});

test('centerOffset shifts the ideal center position', () => {
    assert.deepEqual(computeLayout(1000, 100, 200, 100, 20).center, [410, 610]);
});
