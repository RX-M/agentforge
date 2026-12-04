import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import { unified } from 'unified';

export function splitTutorial(markdown: string): string[] {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(markdown);
  const starts = tree.children
    .filter((node) => node.type === 'heading' && node.depth === 1)
    .map((node) => node.position?.start.offset)
    .filter((offset): offset is number => offset !== undefined);

  return starts.map((start, index) => markdown.slice(start, starts[index + 1]).trim());
}
