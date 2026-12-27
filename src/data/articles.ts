import { ARTICLES_PART_1 } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';
import { BlogArticle } from './articlesTypes';

export type { BlogArticle, ArticleSection } from './articlesTypes';

export const ARTICLES: BlogArticle[] = [...ARTICLES_PART_1, ...ARTICLES_PART_2];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getArticleWordCount(article: BlogArticle): number {
  const chunks: string[] = [article.title, article.intro];
  for (const s of article.sections) {
    chunks.push(s.heading, ...s.paragraphs);
    if (s.bullets) chunks.push(...s.bullets);
    if (s.example) chunks.push(s.example.title, ...s.example.lines);
  }
  return chunks
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}
