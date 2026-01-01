import { useEffect, useMemo, useState } from 'react';
import ActionCard from '../components/ActionCard';
import List from '../components/List';
import ifscMark from '../assets/ifsc-mark.svg';

const TOPICS = [
  {
    id: 'jsx',
    title: 'JSX e template expressions',
    detail: 'Interpolacao de dados e composicao de elementos.',
  },
  {
    id: 'events',
    title: 'Eventos e estados',
    detail: 'useState para controlar interacoes e formularios.',
  },
  {
    id: 'render',
    title: 'Renderizacao de listas',
    detail: 'map, keys e render functions com props.',
  },
  {
    id: 'styles',
    title: 'CSS global, componente e inline',
    detail: 'Combinacao de estilos globais, classes e inline.',
  },
];

function Fundamentals() {
  const [studentName, setStudentName] = useState('');
  const [clicks, setClicks] = useState(0);
  const [showTip, setShowTip] = useState(true);
  const [mountedAt, setMountedAt] = useState('');

  const [grades, setGrades] = useState({ n1: '', n2: '', n3: '' });
  const [pool, setPool] = useState({ length: '', width: '', depth: '' });
  const [accentColor, setAccentColor] = useState('#2563eb');
  const [actionCount, setActionCount] = useState(0);

  useEffect(() => {
    setMountedAt(new Date().toLocaleString('pt-BR'));
  }, []);

  const averageResult = useMemo(() => {
    const values = [grades.n1, grades.n2, grades.n3].map((value) =>
      value === '' ? null : Number(value),
    );
    const isComplete = values.every((value) => value !== null && !Number.isNaN(value));
    if (!isComplete) return { average: null, status: 'Preencha todas as notas.', tone: 'neutral' };
    const average = values.reduce((sum, value) => sum + value, 0) / values.length;
    if (average >= 7) return { average, status: 'Aprovado', tone: 'success' };
    if (average >= 5) return { average, status: 'Recuperacao', tone: 'warning' };
    return { average, status: 'Reprovado', tone: 'danger' };
  }, [grades]);

  const poolVolume = useMemo(() => {
    const values = [pool.length, pool.width, pool.depth].map((value) =>
      value === '' ? null : Number(value),
    );
    const isComplete = values.every((value) => value !== null && !Number.isNaN(value));
    if (!isComplete) return null;
    return values.reduce((total, value) => total * value, 1);
  }, [pool]);

  const greetingName = studentName.trim() ? studentName.trim() : 'visitante';

  return (
    <section className="page-grid">
      <div className="panel wide">
        <div className="card-header">
          <div>
            <p className="eyebrow">Modulo II</p>
            <h3>Fundamentos na pratica</h3>
            <p className="muted">
              JSX, eventos, estado, condicionais e ciclo de vida com useEffect.
            </p>
          </div>
          <span className="pill">
            <span className="pill-dot" aria-hidden="true" />
            {'Montado em: '}
            {mountedAt || 'carregando...'}
          </span>
        </div>
        <div className="divider" />
        {/* Exemplo de comentario em JSX */}
        <div className="form-grid">
          <div>
            <label htmlFor="studentName">Seu nome</label>
            <input
              id="studentName"
              value={studentName}
              onChange={(event) => setStudentName(event.target.value)}
              placeholder="Digite seu nome"
            />
            <p className="helper">{'Ola, '}{greetingName}! Esta frase usa template expressions.</p>
          </div>
          <div className="inline-actions">
            <button type="button" onClick={() => setClicks((prev) => prev + 1)}>
              Somar clique
            </button>
            <button type="button" className="soft-button" onClick={() => setShowTip((prev) => !prev)}>
              Alternar dica
            </button>
            <span className={clicks >= 5 ? 'status-pill success' : 'status-pill warning'}>
              {clicks} cliques
            </span>
          </div>
          {showTip ? (
            <p className="helper">
              {'UseState e previous state: contador atualizado com setState(prev => prev + 1).'}
            </p>
          ) : null}
        </div>
      </div>

      <div className="panel">
        <h3>Imagem em React + CSS inline</h3>
        <div className="image-row">
          <img src={ifscMark} alt="Marca IFSC estilizada" className="ifsc-mark" />
          <div>
            <label htmlFor="accentColor">Cor do destaque</label>
            <input
              id="accentColor"
              type="color"
              value={accentColor}
              onChange={(event) => setAccentColor(event.target.value)}
            />
            <div className="color-swatch" style={{ backgroundColor: accentColor }} />
            <small>Estilo inline aplicado via props style.</small>
          </div>
        </div>
      </div>

      <div className="panel">
        <h3>Calculadora de media</h3>
        <div className="form-grid">
          <div className="form-row">
            <div>
              <label htmlFor="n1">Nota 1</label>
              <input
                id="n1"
                type="number"
                min="0"
                max="10"
                value={grades.n1}
                onChange={(event) => setGrades((prev) => ({ ...prev, n1: event.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="n2">Nota 2</label>
              <input
                id="n2"
                type="number"
                min="0"
                max="10"
                value={grades.n2}
                onChange={(event) => setGrades((prev) => ({ ...prev, n2: event.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="n3">Nota 3</label>
              <input
                id="n3"
                type="number"
                min="0"
                max="10"
                value={grades.n3}
                onChange={(event) => setGrades((prev) => ({ ...prev, n3: event.target.value }))}
              />
            </div>
          </div>
          <div className={`result-card ${averageResult.tone}`}>
            <p className="muted">Media</p>
            <h2>{averageResult.average === null ? '--' : averageResult.average.toFixed(2)}</h2>
            <span className="helper">{averageResult.status}</span>
          </div>
        </div>
      </div>

      <div className="panel">
        <h3>Exercicio: volume da piscina</h3>
        <div className="form-grid">
          <div className="form-row">
            <div>
              <label htmlFor="length">Comprimento (m)</label>
              <input
                id="length"
                type="number"
                min="0"
                value={pool.length}
                onChange={(event) => setPool((prev) => ({ ...prev, length: event.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="width">Largura (m)</label>
              <input
                id="width"
                type="number"
                min="0"
                value={pool.width}
                onChange={(event) => setPool((prev) => ({ ...prev, width: event.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="depth">Profundidade (m)</label>
              <input
                id="depth"
                type="number"
                min="0"
                value={pool.depth}
                onChange={(event) => setPool((prev) => ({ ...prev, depth: event.target.value }))}
              />
            </div>
          </div>
          <div className="result-card neutral">
            <p className="muted">Volume (m³)</p>
            <h2>{poolVolume === null ? '--' : poolVolume.toFixed(2)}</h2>
            <span className="helper">Formula: comprimento x largura x profundidade</span>
          </div>
        </div>
      </div>

      <ActionCard
        title="Props, children e funcao como props"
        eyebrow="Componente reutilizavel"
        description="Este card recebe children e uma funcao disparada via props."
        actionLabel="Disparar acao"
        onAction={() => setActionCount((prev) => prev + 1)}
        tone="info"
      >
        <p className="muted">{`Acoes disparadas: ${actionCount}.`}</p>
        <p className="helper">
          {'O botao chama uma funcao do componente pai, e o conteudo e passado via children.'}
        </p>
      </ActionCard>

      <div className="panel">
        <h3>Renderizacao de listas</h3>
        <List
          items={TOPICS}
          emptyLabel="Nenhum topico ainda."
          renderItem={(item) => (
            <div key={item.id} className="mini-card">
              <strong>{item.title}</strong>
              <p className="muted">{item.detail}</p>
            </div>
          )}
        />
      </div>
    </section>
  );
}

export default Fundamentals;
