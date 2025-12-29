import { useMemo, useState } from 'react';
import ErrorBanner from '../components/ErrorBanner';
import List from '../components/List';
import ProjectCard from '../components/ProjectCard';
import SearchBar from '../components/SearchBar';
import StatsStrip from '../components/StatsStrip';
import { useFetch } from '../hooks/useFetch';
import { createProject, getProjects } from '../services/api';

function Projects() {
  const [filters, setFilters] = useState({ term: '', status: 'all' });
  const [formData, setFormData] = useState({ title: '', owner: '' });
  const [feedback, setFeedback] = useState({ type: '', message: '' });
  const [selectedProject, setSelectedProject] = useState(null);

  const { data: projects, loading, error, refetch } = useFetch(() => getProjects(12), []);

  const filteredProjects = useMemo(() => {
    if (!projects) return [];
    const term = filters.term.trim().toLowerCase();
    return projects
      .filter((project) => {
        if (!term) return true;
        return (
          project.title.toLowerCase().includes(term) ||
          (project.owner ?? '').toLowerCase().includes(term)
        );
      })
      .filter((project) => {
        if (filters.status === 'completed') return project.completed;
        if (filters.status === 'pending') return !project.completed;
        return true;
      });
  }, [projects, filters]);

  const stats = useMemo(() => {
    if (!projects) return [];
    const totals = projects.reduce(
      (acc, curr) => {
        acc.total += 1;
        if (curr.completed) acc.done += 1;
        if (!curr.completed) acc.pending += 1;
        return acc;
      },
      { total: 0, done: 0, pending: 0 },
    );
    return [
      { label: 'Solu\u00e7\u00f5es mapeadas', value: totals.total, description: 'Dados simulados da API' },
      { label: 'Entregues', value: totals.done, description: 'Status true no JSONPlaceholder' },
      { label: 'Em evolu\u00e7\u00e3o', value: totals.pending, description: 'Status false no JSONPlaceholder' },
    ];
  }, [projects]);

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFeedback({ type: '', message: '' });
    if (!formData.title.trim() || !formData.owner.trim()) {
      setFeedback({ type: 'error', message: 'Preencha a solu\u00e7\u00e3o e o cliente antes de enviar.' });
      return;
    }

    try {
      const created = await createProject(formData);
      setFeedback({
        type: 'success',
        message: `Solu\u00e7\u00e3o "${created.title}" registrada (simulado) para ${created.owner}.`,
      });
      setFormData({ title: '', owner: '' });
    } catch (postError) {
      setFeedback({ type: 'error', message: 'Erro ao registrar a solu\u00e7\u00e3o simulada.' });
    }
  };

  return (
    <section className="page-grid">
      <div className="panel">
        <h3>{'Portf\u00f3lio e filtros'}</h3>
        <SearchBar
          filters={filters}
          onFiltersChange={setFilters}
          onSubmit={refetch}
          onReset={() => setFilters({ term: '', status: 'all' })}
        />
        <p className="helper">
          {
            'O SearchBar \u00e9 um componente controlado com useState para filtros e onSubmit para recarregar dados.'
          }
        </p>
        <div className="divider" />
        <StatsStrip stats={stats} />
        <p className="helper">
          {'Indicadores derivados com useMemo e fun\u00e7\u00f5es de array.'}
        </p>
      </div>

      <div className="panel">
        <h3>{'Nova solu\u00e7\u00e3o (formul\u00e1rio controlado)'}</h3>
        <form className="form-grid" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="title">{'Nome da solu\u00e7\u00e3o'}</label>
            <input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleFormChange}
              placeholder="Ex.: Plataforma de analytics em tempo real"
              required
            />
          </div>
          <div>
            <label htmlFor="owner">Cliente</label>
            <input
              id="owner"
              name="owner"
              value={formData.owner}
              onChange={handleFormChange}
              placeholder="Ex.: Grupo Horizonte"
              required
            />
          </div>
          <button type="submit">Cadastrar (POST simulado)</button>
          {feedback.message && (
            <p className={feedback.type === 'error' ? 'error-text' : 'success-text'}>
              {feedback.message}
            </p>
          )}
        </form>
        <p className="helper">
          {'Inputs controlados demonstram valida\u00e7\u00e3o simples e atualiza\u00e7\u00e3o de estado local.'}
        </p>
      </div>

      <div className="panel">
        <div className="page-header">
          <h3>{'Portf\u00f3lio sincronizado'}</h3>
          <button type="button" className="soft-button" onClick={refetch} disabled={loading}>
            Recarregar dados
          </button>
        </div>

        {loading && <p className="muted">Carregando dados com useEffect + fetch...</p>}
        {error && <ErrorBanner message={error} onRetry={refetch} />}

        {!loading && !error ? (
          <List
            items={filteredProjects}
            emptyLabel="Nenhuma solu\u00e7\u00e3o corresponde aos filtros."
            renderItem={(project) => (
              <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
            )}
          />
        ) : null}
        <p className="helper">
          {'List e ProjectCard s\u00e3o reutiliz\u00e1veis e recebem dados via props e callbacks.'}
        </p>
      </div>

      <div className="panel">
        <h3>{'Detalhes r\u00e1pidos'}</h3>
        {selectedProject ? (
          <>
            <p>
              <strong>{'Solu\u00e7\u00e3o:'}</strong> {selectedProject.title}
            </p>
            <p>
              <strong>Status:</strong> {selectedProject.completed ? 'Entregue' : 'Em evolu\u00e7\u00e3o'}
            </p>
            <p>
              <strong>Cliente:</strong> {selectedProject.owner ?? 'n\u00e3o informado'}
            </p>
          </>
        ) : (
          <p className="muted">Selecione um card para ver detalhes.</p>
        )}
        <p className="helper">
          {'Renderiza\u00e7\u00e3o condicional: o painel muda conforme o estado selecionado.'}
        </p>
      </div>
    </section>
  );
}

export default Projects;
