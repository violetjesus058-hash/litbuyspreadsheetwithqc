import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { ref, computed, watch } from 'vue';
import { buildCatalogUrl, issues, stages, describeCase, copyText } from '../.vitepress/theme/logic.mjs';

const order = ['view', 'platform', 'category', 'price', 'season', 'use', 'brand', 'sort', 'page', 'limit', 'utm_source', 'utm_medium', 'utm_campaign'];
for (const options of [{}, { category: 'tees', price: 'under-20' }, { category: 'hoodies,sweaters', season: 'winter', use: 'everyday' }, { brand: "arc'teryx", sort: 'popular', page: 2, limit: 24 }, { brand: 'stüssy' }, { category: null, price: '', season: undefined, qc: 'available', gender: 'all' }]) {
  const u = new URL(buildCatalogUrl(options, 'test'));
  assert.equal(u.origin, 'https://productsite-8wf.pages.dev');
  for (const [key, value] of Object.entries({ view: 'styles', platform: 'litbuy', utm_source: 'litbuy_spreadsheet_with_qc', utm_medium: 'referral', utm_campaign: 'test' })) assert.equal(u.searchParams.get(key), value);
  const keys = [...u.searchParams.keys()];
  assert.deepEqual(keys, [...keys].sort((a, b) => order.indexOf(a) - order.indexOf(b)));
  assert.equal(new Set(keys).size, keys.length);
  for (const key of order.slice(2, 10)) assert.equal(u.searchParams.get(key), options[key] == null || options[key] === '' ? null : String(options[key]));
  assert.equal(u.searchParams.has('qc'), false);
  assert.equal(u.searchParams.has('gender'), false);
}
assert.equal(issues.length, 4);
assert.equal(stages.length, 3);
const allCases = [];
for (const issue of issues) {
  const actions = new Set();
  for (const stage of stages) {
    const result = describeCase(issue.key, stage.key);
    assert.equal(result.issue, issue);
    assert.equal(result.stage, stage);
    assert.equal(result.guide, issue.guide);
    assert.equal(result.evidence.length, 2);
    assert.equal(result.next.length, 2);
    assert.equal(result.evidence[0], stage.evidence);
    assert.equal(result.next[0], stage.action);
    assert.ok(result.message.includes(stage.label));
    assert.ok(result.message.includes(issue.label.toLowerCase()));
    assert.ok(result.message.includes('[add privately in the official support channel]'));
    assert.ok(!/guaranteed|eligible for a refund|within [0-9]+ days/i.test(result.message));
    actions.add(result.next[1]);
    allCases.push(result);
  }
  assert.equal(actions.size, 3, issue.key + ' stage-specific actions');
}
assert.equal(new Set(allCases.map(x => x.message)).size, 12);
for (const [issue, stage] of [[null, 'warehouse'], ['size', null], ['unknown', 'ordered'], ['size', 'unknown'], [undefined, undefined]]) assert.equal(describeCase(issue, stage), null);
assert.match(describeCase('size', 'ordered').next[1], /changed or cancelled/);
assert.match(describeCase('missing', 'warehouse').next[1], /reconcile/);
assert.match(describeCase('tracking', 'international').next[1], /carrier/);
assert.match(describeCase('qc', 'warehouse').next[1], /authenticity/);

let written;
assert.equal(await copyText('test', { writeText: async text => { written = text; } }), 'copied');
assert.equal(written, 'test');
assert.equal(await copyText('test', { writeText: async () => { throw new Error('blocked'); } }), 'manual');
assert.equal(await copyText('test', null), 'manual');
assert.equal(await copyText('test', {}), 'manual');

const source = fs.readFileSync(new URL('../.vitepress/theme/CaseDesk.vue', import.meta.url), 'utf8');
const raw = source.match(/<script setup>([\s\S]*?)<\/script>/)[1];
const body = raw.replace(/^import .*;\s*$/gm, '');
let instanceId = 0;
const stops = [];
function mount(clipboard, withNavigator = true) {
  const context = {
    ref, computed, issues, stages, describeCase, copyText,
    useId: () => 'test-' + ++instanceId,
    watch: (...args) => { const stop = watch(...args); stops.push(stop); return stop; },
  };
  if (withNavigator) context.navigator = { clipboard };
  return vm.runInNewContext(`(function(){${body}; return {issue,stage,status,uid,result,reset,copyMessage}})()`, context);
}
const first = mount({ writeText: async () => {} });
const other = mount(null, false);
assert.notEqual(first.uid, other.uid);
assert.equal(first.issue.value, 'size');
assert.equal(first.stage.value, 'warehouse');
assert.equal(first.status.value, '');
for (const issue of issues) for (const stage of stages) {
  first.issue.value = issue.key;
  first.stage.value = stage.key;
  assert.equal(first.result.value.issue.key, issue.key);
  assert.equal(first.result.value.stage.key, stage.key);
  assert.equal(first.result.value.message, describeCase(issue.key, stage.key).message);
}
assert.equal(other.issue.value, 'size');
assert.equal(other.stage.value, 'warehouse');
first.reset();
assert.equal(first.issue.value, 'size');
assert.equal(first.stage.value, 'warehouse');
await first.copyMessage();
assert.equal(first.status.value, 'copied');
first.stage.value = 'ordered';
assert.equal(first.status.value, '');
await other.copyMessage();
assert.equal(other.status.value, 'manual');
const blocked = mount({ writeText: async () => { throw new Error('blocked'); } });
await blocked.copyMessage();
assert.equal(blocked.status.value, 'manual');

let resolve;
const delayed = mount({ writeText: () => new Promise(r => { resolve = r; }) });
let pending = delayed.copyMessage();
assert.equal(delayed.status.value, 'copying');
resolve();
await pending;
assert.equal(delayed.status.value, 'copied');
pending = delayed.copyMessage();
assert.equal(delayed.status.value, 'copying');
delayed.issue.value = 'missing';
assert.equal(delayed.status.value, '');
resolve();
await pending;
assert.equal(delayed.status.value, '', 'old clipboard completion must not mark the new case copied');
pending = delayed.copyMessage();
delayed.reset();
assert.equal(delayed.status.value, '');
resolve();
await pending;
assert.equal(delayed.status.value, '', 'reset cancels old copy feedback');
assert.equal(delayed.issue.value, 'size');
assert.equal(delayed.stage.value, 'warehouse');
assert.match(source, /useId\(\)/);
assert.match(source, /flush: 'sync'/);
assert.match(source, /:disabled="status === 'copying'"/);
assert.match(source, /readonly/);
assert.ok(!/localStorage|sessionStorage|fetch\(/.test(source));
stops.forEach(stop => stop());
console.log('PASS: supported catalog URLs; 12 stage-specific cases; invalid boundaries; clipboard resolve/reject/unavailable; Vue reactive state, reset, independent instances and cancelled stale-copy feedback.');
