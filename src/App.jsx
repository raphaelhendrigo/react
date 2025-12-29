import { useMemo, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Container from './components/Container';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Reports from './pages/Reports';
import './App.css';
import './styles/forms.css';

const NAV_ITEMS = [
  {
    key: 'home',
    label: 'Empresa',
    description: 'Quem somos, posicionamento e frentes de atua\u00e7\u00e3o',
    tag: 'Institucional',
  },
  {
    key: 'projects',
    label: 'Solu\u00e7\u00f5es',
    description: 'Portf\u00f3lio, propostas e iniciativas em andamento',
    tag: 'Portf\u00f3lio',
  },
  {
    key: 'reports',
    label: 'Insights',
    description: 'Indicadores, riscos e vis\u00e3o executiva de contas',
    tag: 'Analytics',
  },
];

function App() {
  const [activePage, setActivePage] = useState('home');
  const [welcome, setWelcome] = useState(true);

  const activeItem = useMemo(
    () => NAV_ITEMS.find((item) => item.key === activePage),
    [activePage],
  );
  const pageTitle = activeItem?.label ?? 'Empresa';
  const pageSubtitle = activeItem?.description ?? 'Vis\u00e3o geral do painel';
  const pageTag = activeItem?.tag ?? 'Painel';

  const renderPage = () => {
    if (activePage === 'projects') return <Projects />;
    if (activePage === 'reports') return <Reports />;
    return <Home toggleWelcome={() => setWelcome((prev) => !prev)} welcome={welcome} />;
  };

  return (
    <div className="app-shell">
      <Header
        title="Aurora Tecnologia"
        subtitle={
          'Consultoria em tecnologia da informa\u00e7\u00e3o com foco em produto, dados e cloud'
        }
        navItems={NAV_ITEMS}
        active={activePage}
        onNavigate={setActivePage}
      >
        <span className="tag">Digital Engineering</span>
      </Header>

      <Container pageTitle={pageTitle} pageSubtitle={pageSubtitle} pageTag={pageTag}>
        {renderPage()}
      </Container>

      <Footer
        author="Aurora Tecnologia"
        note={
          'Engenharia de software, dados, cloud e ciberseguran\u00e7a para opera\u00e7\u00f5es cr\u00edticas.'
        }
      />
    </div>
  );
}

export default App;
