export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  formula?: string;
  example?: {
    title: string;
    lines: string[];
  };
  bullets?: string[];
  internalLink?: {
    label: string;
    to: string;
  };
}

export interface BlogArticle {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  datePublished: string;
  dateModified: string;
  readTime: string;
  intro: string;
  sections: ArticleSection[];
  relatedSlugs: string[];
}
