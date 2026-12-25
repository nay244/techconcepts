import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export default async ({ load, root, themed }) => {
  const { startLesson } = await load('/src/lib/start.ts');
  const lesson = startLesson();
  const file = (p) => readFileSync(join(root, 'prototypes/d29', p), 'utf8');
  return { css: themed(file('404.css')), js: file('404.js'), lesson: `<a class="link" href="#" data-href="${lesson.url}">Lesson ${lesson.number}, ${lesson.title}</a>` };
};
