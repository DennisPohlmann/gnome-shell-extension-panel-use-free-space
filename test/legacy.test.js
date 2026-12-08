import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

// Body between start and end, indentation ignored (the two builds nest it differently).
function body(src, start, end) {
    const from = src.indexOf(start);
    const to = src.indexOf(end, from);
    assert.ok(from >= 0 && to > from, `markers not found: ${start}`);
    return src.slice(from + start.length, to).split('\n').map(line => line.trim()).join('\n');
}

// A fix in extension.js must also land in the GNOME 42-44 build.
test('legacy vfunc_allocate matches the main build', () => {
    assert.equal(
        body(read('legacy/extension.js'), 'proto.vfunc_allocate = function (box) {', '\n        };'),
        body(read('extension.js'), '() => function (box) {', '\n            });'));
});
