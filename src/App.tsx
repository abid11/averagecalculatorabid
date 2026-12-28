import { Layout } from './components/Layout';
import { getArticleBySlug } from './data/articles';
import { RouterProvider, useRouter } from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { ArticlePage } from './pages/ArticlePage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPage } from './pages/PrivacyPage';

function AppRoutes() {
  const { path } = useRouter();

  let page = <NotFoundPage />;

  if (path === '/') {
    page = <HomePage />;
  } else if (path === '/blog') {
    page = <BlogPage />;
  } else if (path.startsWith('/blog/')) {
    const slug = path.slice('/blog/'.length);
    const article = getArticleBySlug(slug);
    page = article ? <ArticlePage article={article} /> : <NotFoundPage />;
  } else if (path === '/about') {
    page = <AboutPage />;
  } else if (path === '/privacy') {
    page = <PrivacyPage />;
  } else if (path === '/contact') {
    page = <ContactPage />;
  }

  return <Layout>{page}</Layout>;
}

export default function App({ initialPath }: { initialPath?: string } = {}) {
  return (
    <RouterProvider initialPath={initialPath}>
      <AppRoutes />
    </RouterProvider>
  );
}
