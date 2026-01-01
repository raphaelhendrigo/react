import { useMemo, useState } from 'react';
import CourseFlow from '../components/CourseFlow';
import List from '../components/List';
import StatsStrip from '../components/StatsStrip';

const COURSE_OUTLINE = [
  {
    id: 'start',
    title: 'Inicio',
    lessons: ['00 - Comece Aqui'],
  },
  {
    id: 'intro',
    title: 'Modulo I - Introducao',
    lessons: [
      '01 - Introducao',
      '02 - Preparacao do Ambiente',
      '03 - Primeira Aplicacao Hello World',
      '04 - Estrutura dos arquivos do projeto',
      '05 - Dicas como aproveitar melhor o curso',
    ],
  },
  {
    id: 'fundamentos',
    title: 'Modulo II - Fundamentos do React',
    lessons: [
      '06 - O que e JSX',
      '07 - O que e um componente',
      '08 - Comentarios em JSX',
      '09 - Template Expressions',
      '10 - Eventos no Frontend',
      '11 - Funcoes de Renderizacao',
      '12 - Imagens em React',
      '13 - Ciclo de Vida e Estados de um Componente',
      '14 - Hooks e useState',
      '15 - Calculadora de Media (parte1)',
      '16 - Calculadora de Media (parte2)',
      '17 - Exercicio: Volume da Piscina',
      '18 - CSS Global em React',
      '19 - CSS Componente',
      '20 - CSS Inline',
      '21 - Classes Dinamicas',
      '22 - Renderizacao de Listas',
      '23 - Previus State',
      '24 - Renderizacao Condicional',
      '25 - Props em React',
      '26 - Props Children',
      '27 - Funcao como Props',
      '28 - Finalizacao do Modulo',
    ],
  },
  {
    id: 'tic-tac-toe',
    title: 'Modulo III - Jogo da Velha (Tic-Tac-Toe)',
    lessons: [
      '24 - Apresentacao do Modulo',
      '25 - Setup da aplicacao',
      '26 - Componente Square',
      '27 - Componente Game - Inicio',
      '28 - Componente Game - Lidando com o Click',
      '29 - Componente Game - Verificando o Vencedor',
      '30 - Componente Game - Reiniciar o Jogo',
      '31 - Estilizacao da aplicacao',
      '31.b - Exercicio',
      '32 - Finalizacao do Modulo',
    ],
  },
  {
    id: 'flags',
    title: 'Modulo IV - Jogo das Bandeiras & HTTP',
    lessons: [
      '33 - Apresentacao do modulo',
      '34 - Setup Inicial do Projeto',
      '35 - Requisicoes HTTP',
      '36 - Hook useEffect',
      '37 - Teste de Requisicao HTTP e useEffect',
      '38 - Componente Flag',
      '39 - Componente Game - Inicio',
      '40 - Componente Game - startRound',
      '41 - Componente Game - handleOptionClick',
      '42 - Criando o JSX do jogo',
      '43 - CSS do GameFlag',
      '44 - Exercicio',
      '45 - Finalizacao do Modulo',
    ],
  },
  {
    id: 'todo',
    title: 'Modulo V - Gerenciador de Tarefas (To-Do List)',
    lessons: [
      '46 - Apresentacao do Modulo',
      '47 - Setup Inicial da Aplicacao',
      '48 - JSON Server',
      '49 - Componente Task',
      '50 - CSS do Componente Task',
      '51 - Componente ToDo - Cabecalho',
      '52 - CSS do Componente ToDo - Cabecalho',
      '53 - Listar Tarefas',
      '54 - Adicionar nova Tarefa',
      '55 - Editando a Tarefa (parte 1)',
      '56 - Editando a Tarefa (parte 2)',
      '57 - Alterando o Status da Tarefa',
      '58 - Deletando uma tarefa',
      '59 - CSS das Inputs e Botoes',
      '60 - UseRef - Foco em inputs',
      '61 - Finalizacao do Modulo e Exercicio',
    ],
  },
  {
    id: 'darkmode',
    title: 'Modulo VI - Projeto DarkMode',
    lessons: [
      '62 - Apresentacao do Modulo',
      '63 - Setup Inicial',
      '64 - Configurar Fonte',
      '65 - Botao DarkMode',
      '66 - Finalizando o Cabecalho',
      '67 - Estrutura das Divs',
      '68 - Titulo e Paragrafo',
      '69 - Botoes e Review',
      '70 - CSS dos Botoes e Reviews',
      '71 - Div Code Example',
      '72 - Responsividade',
      '73 - LocalStorage',
      '74 - Finalizacao do Modulo',
    ],
  },
  {
    id: 'quotes',
    title: 'Modulo VII - App de Citacoes (Quotes)',
    lessons: [
      '75 - Apresentacao do Projeto',
      '76 - Instalacao da API e Setup Inicial',
      '77 - Importacao das fontes e bibliotecas',
      '78 - Criacao das States e useEffect',
      '79 - Inicio da construcao da tela',
      '80 - Citacoes e Botoes (parte1)',
      '81 - Citacoes e Botoes (parte2)',
      '82 - Funcao Favoritar',
      '83 - Botao FavIcon',
      '84 - Container Favorites',
      '85 - Mostrando as citacoes favoritas',
      '86 - Excluindo citacoes favoritas',
      '87 - Responsividade',
      '88 - Finalizacao do Modulo',
    ],
  },
  {
    id: 'deploy',
    title: 'Modulo VIII - Deploy e Conclusao',
    lessons: ['89 - Como Publicar Aplicacoes', '90 - Trabalho Final e Finalizacao do Curso'],
  },
];

const LIVE_CLASSES = [
  {
    id: 'live-01',
    title: 'Ao vivo - Aula Inaugural Turma 01',
    detail: 'Apresentacao do curso e combinados iniciais.',
  },
  {
    id: 'live-02',
    title: 'Ao vivo - Aula Inaugural Turma 02',
    detail: 'Reforco de cronograma, avaliacao e canais de apoio.',
  },
];

const APPENDIX_ONE = [
  'HTML para iniciantes - Aprenda HTML em 1 hora',
  'CSS para iniciantes - Aprenda CSS e crie um projeto',
  'HTML e CSS com projeto - HTML e CSS para iniciantes',
  'CSS Para Iniciantes 2024 - Aprenda CSS com Exercicios E Projetos',
];

const APPENDIX_TWO = [
  'Introducao ao Javascript para React',
  'Declaracao de Variaveis',
  'Tipagem de Variaveis',
  'Operadores Javascript',
  'Operador Ternario',
  'ArrowFunction',
  'Operador Spread',
  'Metodo Map',
  'Metodo Filter',
  'Metodo Find',
  'Destructing',
  'Import Export',
  'Finalizacao do Modulo',
];

const CHECKLIST = [
  'JSX e template expressions',
  'Componentes, props e children',
  'Eventos e estados com useState',
  'useEffect para ciclo de vida e HTTP',
  'Listas, condicionais e classes dinamicas',
  'Projetos praticos: jogos, todo, dark mode, quotes',
  'Deploy no Google Cloud Platform',
];

function Home() {
  const [openModule, setOpenModule] = useState(COURSE_OUTLINE[0].id);
  const [checkedItems, setCheckedItems] = useState(() =>
    CHECKLIST.reduce((acc, item) => ({ ...acc, [item]: false }), {}),
  );

  const totals = useMemo(() => {
    const moduleLessons = COURSE_OUTLINE.reduce((sum, module) => sum + module.lessons.length, 0);
    const extraLessons = LIVE_CLASSES.length + APPENDIX_ONE.length + APPENDIX_TWO.length;
    return {
      moduleLessons,
      extraLessons,
      totalLessons: moduleLessons + extraLessons,
    };
  }, []);

  const stats = useMemo(
    () => [
      {
        label: 'Modulos principais',
        value: COURSE_OUTLINE.length - 1,
        description: 'Do modulo I ao VIII, mais inicio.',
      },
      {
        label: 'Aulas do roteiro',
        value: totals.totalLessons,
        description: 'Inclui modulos, apendices e aulas ao vivo.',
      },
      {
        label: 'Projetos praticos',
        value: 5,
        description: 'Tic-Tac-Toe, Flags, To-Do, DarkMode, Quotes.',
      },
    ],
    [totals.totalLessons],
  );

  const toggleChecklist = (item) => {
    setCheckedItems((prev) => ({ ...prev, [item]: !prev[item] }));
  };

  const toggleModule = (id) => {
    setOpenModule((prev) => (prev === id ? '' : id));
  };

  return (
    <section className="page-grid">
      <div className="panel hero-card">
        <h2>Projeto final: Programacao Frontend com React e JavaScript</h2>
        <p className="muted">
          Portfolio completo do curso do IFSC (Campus Canoinhas), organizado por modulos e
          projetos praticos. Esta pagina consolida o roteiro, a experiencia com componentes e
          os desafios aplicados durante as aulas.
        </p>
        <div className="chip-row">
          <span className="badge">IFSC</span>
          <span className="badge badge-outline">React</span>
          <span className="badge badge-outline">JavaScript</span>
          <span className="badge badge-outline">Frontend</span>
        </div>
        <div className="divider" />
        <p className="helper">
          {'Total de atividades mapeadas: '}
          <strong>{totals.totalLessons}</strong>.
        </p>
      </div>

      <div className="panel">
        <h3>Indicadores do roteiro</h3>
        <StatsStrip stats={stats} />
      </div>

      <div className="panel">
        <h3>Roteiro completo</h3>
        <div className="accordion">
          {COURSE_OUTLINE.map((module) => {
            const isOpen = openModule === module.id;
            return (
              <div key={module.id} className={isOpen ? 'accordion-item open' : 'accordion-item'}>
                <button
                  type="button"
                  className="accordion-trigger"
                  onClick={() => toggleModule(module.id)}
                  aria-expanded={isOpen}
                >
                  <span>{module.title}</span>
                  <span className="module-count">{module.lessons.length} aulas</span>
                </button>
                {isOpen ? (
                  <ul className="lesson-list">
                    {module.lessons.map((lesson) => (
                      <li key={lesson}>{lesson}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      <div className="panel">
        <h3>Aulas ao vivo</h3>
        <List
          items={LIVE_CLASSES}
          emptyLabel="Nenhuma aula ao vivo cadastrada."
          renderItem={(item) => (
            <div key={item.id} className="mini-card">
              <strong>{item.title}</strong>
              <p className="muted">{item.detail}</p>
            </div>
          )}
        />
      </div>

      <div className="panel">
        <h3>Apendice 1 - HTML e CSS</h3>
        <div className="lesson-grid">
          {APPENDIX_ONE.map((lesson) => (
            <div key={lesson} className="mini-card">
              <strong>{lesson}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="panel">
        <h3>Apendice 2 - JavaScript para React</h3>
        <div className="lesson-grid">
          {APPENDIX_TWO.map((lesson) => (
            <div key={lesson} className="mini-card">
              <strong>{lesson}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="panel">
        <h3>Checklist de competencias aplicadas</h3>
        <ul className="checklist">
          {CHECKLIST.map((item) => (
            <li key={item} className={checkedItems[item] ? 'check-item checked' : 'check-item'}>
              <label>
                <input
                  type="checkbox"
                  checked={checkedItems[item]}
                  onChange={() => toggleChecklist(item)}
                />
                <span>{item}</span>
              </label>
            </li>
          ))}
        </ul>
        <p className="helper">Lista interativa com eventos, estado e classes dinamicas.</p>
      </div>

      <div className="panel">
        <h3>Fluxo do curso</h3>
        <CourseFlow />
      </div>
    </section>
  );
}

export default Home;
