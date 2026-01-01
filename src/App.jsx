import { useMemo, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Container from './components/Container';
import Home from './pages/Home';
import Fundamentals from './pages/Fundamentals';
import Projects from './pages/Projects';
import Deploy from './pages/Deploy';
import './App.css';
import './styles/forms.css';

const NAV_ITEMS = [
  {
    key: 'overview',
    label: 'Roteiro',
    description: 'Roteiro completo, apendices e aulas ao vivo.',
    tag: 'Visao geral',
  },
  {
    key: 'fundamentals',
    label: 'Fundamentos',
    description: 'JSX, componentes, eventos, estados e CSS.',
    tag: 'Modulo II',
  },
  {
    key: 'projects',
    label: 'Projetos',
    description: 'Jogos, to-do, dark mode e quotes.',
    tag: 'Modulos III-VII',
  },
  {
    key: 'deploy',
    label: 'Deploy',
    description: 'Publicacao no Google Cloud Platform.',
    tag: 'Modulo VIII',
  },
];

const SITE_URL = 'https://storage.googleapis.com/ifscreact-web-1855/index.html';
const BUCKET_NAME = 'ifscreact-web-1855';
const PROJECT_ID = 'ifscreact';

function App() {
  const [activePage, setActivePage] = useState('overview');

  const activeItem = useMemo(
    () => NAV_ITEMS.find((item) => item.key === activePage),
    [activePage],
  );

  const pageTitle = activeItem?.label ?? 'Roteiro';
  const pageSubtitle = activeItem?.description ?? '';
  const pageTag = activeItem?.tag ?? 'Projeto';

  const renderPage = () => {
    if (activePage === 'fundamentals') return <Fundamentals />;
    if (activePage === 'projects') return <Projects />;
    if (activePage === 'deploy') {
      return <Deploy siteUrl={SITE_URL} bucketName={BUCKET_NAME} projectId={PROJECT_ID} />;
    }
    return <Home />;
  };

  return (
    <div className="app-shell">
      <Header
        title="Programacao Frontend com React"
        subtitle="Instituto Federal de Santa Catarina - Campus Canoinhas"
        navItems={NAV_ITEMS}
        active={activePage}
        onNavigate={setActivePage}
      >
        <span className="tag">Projeto final</span>
      </Header>

      <Container pageTitle={pageTitle} pageSubtitle={pageSubtitle} pageTag={pageTag}>
        {renderPage()}
      </Container>

      <Footer
        author="Raphael Hendrigo de Souza Goncalves"
        note="Professor Eduardo Luis Gomes | Curso de Programacao Frontend"
      />
    </div>
  );
}

export default App;
