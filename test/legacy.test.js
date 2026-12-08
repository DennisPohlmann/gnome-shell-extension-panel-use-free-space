import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const fromClass = src => src.slice(src.indexOf('class PanelUseFreeSpace'));

// A fix in extension.js must also land in the GNOME 42-44 build.
test('legacy/extension.js matches extension.js apart from the module glue', () => {
    const main = fromClass(read('extension.js'))
        .replace('class PanelUseFreeSpace extends Extension {', 'class PanelUseFreeSpace {');
    const legacy = fromClass(read('legacy/extension.js'))
        .replace(/\nfunction init\(\) \{[\s\S]*$/, '');
    assert.equal(legacy, main);
});
