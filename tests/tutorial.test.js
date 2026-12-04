import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { createServer } from 'vite';

const server = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false },
});
const { splitTutorial } = await server.ssrLoadModule('/src/services/tutorial.ts');
after(() => server.close());

test('splits top-level headings while retaining subheadings and Markdown', () => {
  const sections = splitTutorial('# First\n\nText\n\n## Detail\n\n- item\n\n# Second\n\nNext');
  assert.deepEqual(sections, [
    '# First\n\nText\n\n## Detail\n\n- item',
    '# Second\n\nNext',
  ]);
});

test('does not split headings inside fenced code or nested blocks', () => {
  const sections = splitTutorial('# First\n\n```sh\n# comment\n```\n\n> # Quote\n\n# Second');
  assert.equal(sections.length, 2);
  assert.match(sections[0], /# comment/);
  assert.match(sections[0], /> # Quote/);
  assert.equal(sections[1], '# Second');
});

test('returns no sections when there is no top-level heading', () => {
  assert.deepEqual(splitTutorial('## Subheading\n\nText'), []);
});
