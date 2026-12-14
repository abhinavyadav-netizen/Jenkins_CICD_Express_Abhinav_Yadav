const test = require('node:test');
const assert = require('node:assert');
const app = require('../server');

test('GET / shows the form', async () => {
  const server = app.listen(0);
  const port = server.address().port;
  try {
    const res = await fetch(`http://localhost:${port}/`);
    const html = await res.text();
    assert.strictEqual(res.status, 200);
    assert.ok(html.includes('<form'));
    assert.ok(html.includes('name="email"'));
  } finally {
    server.close();
  }
});
