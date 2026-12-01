import { useEffect } from 'react';
import { Header, Footer } from './components';
import { titles } from './content';
import { normalizeAuniPath } from './paths';
import {
  About,
  Areas,
  Contact,
  DefaultPage,
  Editorial,
  Home,
  Notices,
  NotFound,
  Privacy,
  Projects,
  Register,
  Rules,
  StudentRedirect,
  Supplier,
  Transparency,
} from './pages';
export function App({ path: rawPath }: { path: string }) {
  const path = normalizeAuniPath(rawPath);
  useEffect(() => {
    document.title = `${titles[path] ?? 'Página não encontrada'} – AUNI`;
  }, [path]);
  const pages: Record<string, React.ReactNode> = {
    '/': <Home />,
    '/index.html': <Home />,
    '/sobre.html': <About />,
    '/areas.html': <Areas />,
    '/projetos.html': <Projects />,
    '/editais.php': <Notices />,
    '/editais.html': <Notices />,
    '/noticias.html': <Editorial />,
    '/publicacoes.html': <Editorial publication />,
    '/contato.html': <Contact />,
    '/transparencia.html': <Transparency />,
    '/privacidade.html': <Privacy />,
    '/regulamento.html': <Rules />,
    '/cadastrese.html': <Register />,
    '/matricula_aluno.php': <StudentRedirect />,
    '/sistema/v3/fornecedor/cadastro': <Supplier />,
    '/default.php': <DefaultPage />,
  };
  return (
    <>
      <Header path={path} />
      <main id="main" tabIndex={-1}>
        {pages[path] ?? <NotFound />}
      </main>
      <Footer />
    </>
  );
}
