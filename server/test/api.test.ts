import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app';
import type { Catalog } from '../../shared/speaking';

test('catalog, materials, access restrictions and headers', async t => {
  const app = await createApp(400);
  t.after(() => app.close());
  await app.listen(0, '127.0.0.1');
  const url = await app.getUrl();
  const base = url + '/api/speaking';
  const response = await fetch(base, { headers: { Origin: 'https://other.invalid' } });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('access-control-allow-origin'), null);
  assert.equal(response.headers.get('x-powered-by'), null);
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  assert.match(response.headers.get('content-security-policy') ?? '', /frame-ancestors 'none'/);
  const { topics, cards }: Catalog = await response.json();
  assert.ok(topics.length && cards.length);
  for (const { vocabularyKey } of [...topics, ...cards]) {
    for (const kind of ['grammar', 'vocabulary']) {
      const result = await fetch(base + '/' + kind + '/' + vocabularyKey);
      assert.equal(result.status, 200, vocabularyKey);
      const data = await result.json();
      assert.equal(Object.keys(data.bands).length, 9);
      assert.ok(kind === 'grammar' ? data.patterns && data.examples : data.entries);
    }
  }
  for (const path of ['/data/part-1-topics-and-questions.json', '/api/speaking/grammar/part-1/missing',
    '/api/speaking/unknown/' + topics[0].vocabularyKey, '/api/speaking/grammar/part-1/a%2Fb']) {
    assert.equal((await fetch(url + path)).status, 404);
  }
  assert.equal((await fetch(base, { method: 'POST' })).status, 404);
});

test('API rate limit', async t => {
  const app = await createApp(1);
  t.after(() => app.close());
  await app.listen(0, '127.0.0.1');
  const url = await app.getUrl() + '/api/speaking';
  assert.equal((await fetch(url)).status, 200);
  assert.equal((await fetch(url)).status, 429);
});
