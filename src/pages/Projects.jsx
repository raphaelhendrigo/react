import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const FLAG_ENDPOINT = 'https://restcountries.com/v3.1/all?fields=name,flags,region';
const QUOTE_ENDPOINT = 'https://api.quotable.io/random';
const TASKS_STORAGE = 'ifsc_tasks';
const QUOTES_STORAGE = 'ifsc_favorites';
const THEME_STORAGE = 'ifsc_theme';

function Projects() {
  return (
    <section className="page-grid">
      <div className="panel wide">
        <TicTacToe />
      </div>

      <div className="panel wide">
        <FlagGame />
      </div>

      <div className="panel wide">
        <TodoList />
      </div>

      <div className="panel">
        <DarkModeCard />
      </div>

      <div className="panel wide">
        <QuotesCard />
      </div>
    </section>
  );
}

function TicTacToe() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [history, setHistory] = useState([]);

  const winner = useMemo(() => calculateWinner(squares), [squares]);
  const isDraw = useMemo(() => squares.every(Boolean) && !winner, [squares, winner]);

  const handleSquareClick = (index) => {
    if (squares[index] || winner) return;
    const nextValue = xIsNext ? 'X' : 'O';
    const nextSquares = squares.map((value, idx) => (idx === index ? nextValue : value));
    setSquares(nextSquares);
    setXIsNext((prev) => !prev);
    setHistory((prev) => [...prev, { index, player: nextValue }]);
  };

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setHistory([]);
  };

  const statusText = winner
    ? `Vencedor: ${winner}`
    : isDraw
      ? 'Empate!'
      : `Proximo jogador: ${xIsNext ? 'X' : 'O'}`;

  return (
    <div className="game-card">
      <div className="card-header">
        <div>
          <p className="eyebrow">Modulo III</p>
          <h3>Jogo da Velha (Tic-Tac-Toe)</h3>
          <p className="muted">Estado, eventos, renderizacao condicional e reinicio do jogo.</p>
        </div>
        <button type="button" className="soft-button" onClick={resetGame}>
          Reiniciar
        </button>
      </div>
      <div className="divider" />
      <div className="ttt-layout">
        <div>
          <p className="status-pill info">{statusText}</p>
          <div className="ttt-board">
            {squares.map((value, index) => (
              <button
                key={`cell-${index}`}
                type="button"
                className={value ? 'ttt-cell filled' : 'ttt-cell'}
                onClick={() => handleSquareClick(index)}
              >
                {value}
              </button>
            ))}
          </div>
        </div>
        <div className="ttt-history">
          <h4>Historico</h4>
          {history.length ? (
            <ol>
              {history.map((move, idx) => (
                <li key={`${move.player}-${move.index}-${idx}`}>
                  {`Jogada ${idx + 1}: ${move.player} na posicao ${move.index + 1}`}
                </li>
              ))}
            </ol>
          ) : (
            <p className="muted">Sem jogadas ainda.</p>
          )}
        </div>
      </div>
    </div>
  );
}

function FlagGame() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [round, setRound] = useState(null);
  const [selected, setSelected] = useState('');
  const [feedback, setFeedback] = useState('');
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  const startRound = useCallback(() => {
    if (countries.length < 4) return;
    const options = sampleItems(countries, 4);
    const answer = options[Math.floor(Math.random() * options.length)];
    setRound({ options, answer });
    setSelected('');
    setFeedback('');
  }, [countries]);

  useEffect(() => {
    let ignore = false;
    const loadFlags = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(FLAG_ENDPOINT);
        if (!response.ok) throw new Error('Falha ao carregar bandeiras.');
        const data = await response.json();
        const normalized = data
          .filter((item) => item?.flags?.png && item?.name?.common)
          .map((item) => ({
            name: item.name.common,
            flag: item.flags.png,
            region: item.region || 'Global',
          }));
        if (!ignore) setCountries(normalized);
      } catch (err) {
        if (!ignore) setError(err.message ?? 'Erro ao buscar bandeiras.');
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    loadFlags();
    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    if (countries.length) startRound();
  }, [countries, startRound]);

  const handleOptionClick = (option) => {
    if (!round || selected) return;
    setSelected(option.name);
    if (option.name === round.answer.name) {
      setScore((prev) => prev + 1);
      setStreak((prev) => prev + 1);
      setFeedback('Acertou!');
    } else {
      setStreak(0);
      setFeedback(`Errou! Era ${round.answer.name}.`);
    }
  };

  return (
    <div className="game-card">
      <div className="card-header">
        <div>
          <p className="eyebrow">Modulo IV</p>
          <h3>Jogo das Bandeiras</h3>
          <p className="muted">HTTP, useEffect, estados e logica de rodada.</p>
        </div>
        <div className="flag-score">
          <span className="status-pill info">Pontos: {score}</span>
          <span className="status-pill">Sequencia: {streak}</span>
          <button type="button" className="soft-button" onClick={startRound}>
            Nova rodada
          </button>
        </div>
      </div>
      <div className="divider" />
      {loading && <p className="muted">Carregando bandeiras...</p>}
      {error && <p className="error-text">{error}</p>}
      {!loading && !error && round ? (
        <div className="flag-layout">
          <div className="flag-card">
            <img src={round.answer.flag} alt={`Bandeira de ${round.answer.name}`} />
            <p className="helper">Regiao: {round.answer.region}</p>
          </div>
          <div className="flag-options">
            {round.options.map((option) => {
              const isSelected = selected === option.name;
              const isCorrect = selected && option.name === round.answer.name;
              return (
                <button
                  key={option.name}
                  type="button"
                  className={
                    isSelected
                      ? isCorrect
                        ? 'flag-option correct'
                        : 'flag-option wrong'
                      : 'flag-option'
                  }
                  onClick={() => handleOptionClick(option)}
                >
                  {option.name}
                </button>
              );
            })}
            {feedback ? <p className="helper">{feedback}</p> : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function TodoList() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem(TASKS_STORAGE);
    if (!saved) {
      return [
        { id: 1, title: 'Revisar hooks e useState', done: false },
        { id: 2, title: 'Implementar jogo da velha', done: true },
      ];
    }
    try {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  });
  const [taskTitle, setTaskTitle] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');
  const inputRef = useRef(null);
  const editInputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(TASKS_STORAGE, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    if (editingId && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [editingId]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const doneCount = useMemo(() => tasks.filter((task) => task.done).length, [tasks]);

  const handleAddTask = (event) => {
    event.preventDefault();
    const title = taskTitle.trim();
    if (!title) return;
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), title, done: false },
    ]);
    setTaskTitle('');
    inputRef.current?.focus();
  };

  const toggleTask = (taskId) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === taskId ? { ...task, done: !task.done } : task)),
    );
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditingText(task.title);
  };

  const saveEdit = () => {
    const title = editingText.trim();
    if (!title) return;
    setTasks((prev) =>
      prev.map((task) => (task.id === editingId ? { ...task, title } : task)),
    );
    setEditingId(null);
    setEditingText('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  const removeTask = (taskId) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  };

  return (
    <div className="game-card">
      <div className="card-header">
        <div>
          <p className="eyebrow">Modulo V</p>
          <h3>Gerenciador de tarefas</h3>
          <p className="muted">
            CRUD completo com foco em estados, formularios controlados e useRef.
          </p>
        </div>
        <div className="todo-summary">
          <span className="status-pill info">Total: {tasks.length}</span>
          <span className="status-pill">Concluidas: {doneCount}</span>
        </div>
      </div>
      <div className="divider" />
      <form className="form-row" onSubmit={handleAddTask}>
        <input
          ref={inputRef}
          value={taskTitle}
          onChange={(event) => setTaskTitle(event.target.value)}
          placeholder="Nova tarefa"
        />
        <button type="submit">Adicionar</button>
      </form>
      <div className="todo-list">
        {tasks.map((task) => (
          <div key={task.id} className={task.done ? 'todo-item done' : 'todo-item'}>
            <label>
              <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} />
              {editingId === task.id ? (
                <input
                  ref={editInputRef}
                  value={editingText}
                  onChange={(event) => setEditingText(event.target.value)}
                />
              ) : (
                <span>{task.title}</span>
              )}
            </label>
            <div className="todo-actions">
              {editingId === task.id ? (
                <>
                  <button type="button" className="soft-button" onClick={saveEdit}>
                    Salvar
                  </button>
                  <button type="button" className="soft-button" onClick={cancelEdit}>
                    Cancelar
                  </button>
                </>
              ) : (
                <>
                  <button type="button" className="soft-button" onClick={() => startEdit(task)}>
                    Editar
                  </button>
                  <button type="button" className="soft-button danger" onClick={() => removeTask(task.id)}>
                    Excluir
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DarkModeCard() {
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_STORAGE) || 'light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_STORAGE, theme);
  }, [theme]);

  return (
    <div className="game-card">
      <p className="eyebrow">Modulo VI</p>
      <h3>Dark mode</h3>
      <p className="muted">Alternancia de tema com localStorage.</p>
      <button
        type="button"
        className="soft-button"
        onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      >
        {theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
      </button>
      <div className="theme-preview">
        <strong>Preview</strong>
        <p className="muted">Mudanca global de variaveis CSS.</p>
      </div>
    </div>
  );
}

function QuotesCard() {
  const [quote, setQuote] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem(QUOTES_STORAGE);
    if (!saved) return [];
    try {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isFavorite = useMemo(() => {
    if (!quote) return false;
    return favorites.some((item) => item.id === quote.id);
  }, [favorites, quote]);

  const fetchQuote = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(QUOTE_ENDPOINT);
      if (!response.ok) throw new Error('Falha ao buscar citacao.');
      const data = await response.json();
      setQuote({ id: data._id, content: data.content, author: data.author });
    } catch (err) {
      setError(err.message ?? 'Erro ao buscar citacao.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQuote();
  }, [fetchQuote]);

  useEffect(() => {
    localStorage.setItem(QUOTES_STORAGE, JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = () => {
    if (!quote) return;
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === quote.id);
      if (exists) return prev.filter((item) => item.id !== quote.id);
      return [...prev, quote];
    });
  };

  const removeFavorite = (id) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="game-card">
      <div className="card-header">
        <div>
          <p className="eyebrow">Modulo VII</p>
          <h3>App de citacoes</h3>
          <p className="muted">HTTP, favoritos e persistencia local.</p>
        </div>
        <div className="quote-actions">
          <button type="button" className="soft-button" onClick={fetchQuote} disabled={loading}>
            Nova citacao
          </button>
          <button type="button" onClick={toggleFavorite} disabled={!quote}>
            {isFavorite ? 'Remover favorito' : 'Favoritar'}
          </button>
        </div>
      </div>
      <div className="divider" />
      {loading && <p className="muted">Carregando citacao...</p>}
      {error && <p className="error-text">{error}</p>}
      {!loading && !error && quote ? (
        <blockquote className="quote">
          <p>"{quote.content}"</p>
          <footer>- {quote.author}</footer>
        </blockquote>
      ) : null}
      <div className="divider" />
      <h4>Favoritas</h4>
      <div className="favorite-list">
        {favorites.length ? (
          favorites.map((item) => (
            <div key={item.id} className="favorite-item">
              <p>"{item.content}"</p>
              <div className="favorite-meta">
                <span className="muted">{item.author}</span>
                <button type="button" className="soft-button" onClick={() => removeFavorite(item.id)}>
                  Excluir
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="muted">Nenhuma citacao favorita ainda.</p>
        )}
      </div>
    </div>
  );
}

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function calculateWinner(squares) {
  for (const [a, b, c] of WINNING_LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

function sampleItems(list, size) {
  const items = [...list];
  items.sort(() => 0.5 - Math.random());
  return items.slice(0, size);
}

export default Projects;
