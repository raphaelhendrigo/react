import PropTypes from 'prop-types';
import { useMemo, useState } from 'react';
import CourseFlow from '../components/CourseFlow';
import StatsStrip from '../components/StatsStrip';

function Home({ welcome, toggleWelcome }) {
  const [focus, setFocus] = useState('cloud');

  const pillars = useMemo(
    () => [
      { id: 1, title: 'Cloud e arquitetura', tag: 'cloud' },
      { id: 2, title: 'Dados e IA aplicada', tag: 'data' },
      { id: 3, title: 'Produtos digitais', tag: 'product' },
      { id: 4, title: 'Ciberseguran\u00e7a', tag: 'security' },
    ],
    [],
  );

  const focusText = useMemo(() => {
    if (focus === 'data') return 'pipelines anal\u00edticos, IA aplicada e governan\u00e7a de dados';
    if (focus === 'product') return 'descoberta de produto, UX e squads multidisciplinares';
    if (focus === 'security') return 'monitoramento, hardening e resposta a incidentes';
    return 'arquitetura cloud, moderniza\u00e7\u00e3o e SRE';
  }, [focus]);

  const componentGuide = [
    {
      id: 'Header',
      title: 'Header',
      description:
        'Recebe t\u00edtulo e navega\u00e7\u00e3o via props, destacando organiza\u00e7\u00e3o por componentes.',
    },
    {
      id: 'Container',
      title: 'Container',
      description: 'Controla o layout e exibe metadados da p\u00e1gina atual.',
    },
    {
      id: 'StatsStrip',
      title: 'StatsStrip',
      description: 'Renderiza indicadores com dados preparados via useMemo.',
    },
    {
      id: 'List',
      title: 'List + ProjectCard',
      description: 'Lista reaproveit\u00e1vel que recebe fun\u00e7\u00e3o renderItem e cards por props.',
    },
  ];

  const stats = [
    {
      label: 'Squads ativas',
      value: 6,
      description: 'Times dedicados a produto, dados, cloud e seguran\u00e7a.',
    },
    {
      label: 'Entregas no trimestre',
      value: 18,
      description: 'Indicador exibido pelo componente StatsStrip.',
    },
    {
      label: 'NPS consultoria',
      value: '74',
      description: 'M\u00e9trica simulada para demonstrar n\u00fameros no painel.',
    },
  ];

  return (
    <section className="page-grid">
      <div className="panel hero-card">
        <h2>
          {welcome
            ? 'Aurora Tecnologia: evolu\u00e7\u00e3o digital com impacto mensur\u00e1vel'
            : 'Projeto final pronto para avalia\u00e7\u00e3o e apresenta\u00e7\u00e3o'}
        </h2>
        <p className="muted">
          {
            'A Aurora atua como parceira estrat\u00e9gica em tecnologia da informa\u00e7\u00e3o, conectando produto, dados e seguran\u00e7a para acelerar resultados. Este painel \u00e9 o trabalho final do curso PROGRAMA\u00c7\u00c3O FRONTEND COM A BIBLIOTECA REACT E JAVASCRIPT.'
          }
        </p>
        <div className="chip-row">
          {pillars.map((item) => (
            <button
              key={item.id}
              type="button"
              className={focus === item.tag ? 'chip-button active' : 'chip-button'}
              onClick={() => setFocus(item.tag)}
            >
              {item.title}
            </button>
          ))}
        </div>
        <div className="divider" />
        <p className="helper">
          {'Este card demonstra useState para alternar mensagens e destacar pilares. Foco atual: '}
          {focusText}.
        </p>
        <button type="button" onClick={toggleWelcome}>
          Alternar mensagem
        </button>
      </div>

      <div className="panel">
        <h3>{'Ficha acad\u00eamica'}</h3>
        <p className="muted">
          Professor: <strong>Eduardo Luis Gomes</strong>
        </p>
        <p className="muted">
          Aluno: <strong>{'Raphael Hendrigo de Souza Gon\u00e7alves'}</strong>
        </p>
        <p className="muted">{'Institui\u00e7\u00e3o: IFSC - Campus Canoinhas'}</p>
        <p className="helper">
          {
            'Este bloco evidencia o uso de texto sem\u00e2ntico, hierarquia tipogr\u00e1fica e organiza\u00e7\u00e3o em cards.'
          }
        </p>
      </div>

      <div className="panel">
        <h3>{'Pilares de atua\u00e7\u00e3o'}</h3>
        <ul className="list">
          <li>{'Moderniza\u00e7\u00e3o de sistemas legados e APIs.'}</li>
          <li>{'Data lakes, BI e modelos de IA para decis\u00e3o.'}</li>
          <li>Arquitetura cloud, observabilidade e SRE.</li>
          <li>{'Seguran\u00e7a aplicada e continuidade de neg\u00f3cio.'}</li>
        </ul>
        <small className="muted">
          {'Lista renderizada com array.map, refor\u00e7ando conceitos de JSX e keys.'}
        </small>
      </div>

      <div className="panel">
        <h3>Guia de componentes</h3>
        <div className="list-grid">
          {componentGuide.map((item) => (
            <div key={item.id} className="mini-card">
              <strong>{item.title}</strong>
              <p className="muted">{item.description}</p>
            </div>
          ))}
        </div>
        <p className="helper">
          {'Cada card \u00e9 gerado com map e demonstra comunica\u00e7\u00e3o via props entre componentes.'}
        </p>
      </div>

      <div className="panel">
        <h3>Fluxograma do curso</h3>
        <CourseFlow />
        <p className="helper">
          {'O diagrama foi inclu\u00eddo para contextualizar a jornada do curso at\u00e9 o trabalho final.'}
        </p>
      </div>

      <div className="panel">
        <h3>Resumo operacional</h3>
        <StatsStrip stats={stats} />
        <p className="helper">
          {'Os n\u00fameros s\u00e3o simulados e organizados via componente reutiliz\u00e1vel.'}
        </p>
      </div>
    </section>
  );
}

Home.propTypes = {
  welcome: PropTypes.bool.isRequired,
  toggleWelcome: PropTypes.func.isRequired,
};

export default Home;
