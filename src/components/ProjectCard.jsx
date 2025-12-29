import PropTypes from 'prop-types';
import StatusBadge from './StatusBadge';

function ProjectCard({ project, onSelect }) {
  const status = project.completed ? 'completed' : 'pending';

  return (
    <article className="panel card">
      <div className="card-header">
        <StatusBadge status={status} />
        <small className="muted">ID interno {project.id}</small>
      </div>
      <h3>{project.title}</h3>
      <p className="muted">Cliente: {project.owner ?? 'n\u00e3o definido'}</p>
      <div className="divider" />
      <div className="inline-actions">
        <button type="button" className="soft-button" onClick={() => onSelect(project)}>
          Ver detalhes
        </button>
        <span className="helper">Clique para detalhar a iniciativa.</span>
      </div>
    </article>
  );
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.number,
    title: PropTypes.string,
    completed: PropTypes.bool,
    owner: PropTypes.string,
  }).isRequired,
  onSelect: PropTypes.func.isRequired,
};

export default ProjectCard;
