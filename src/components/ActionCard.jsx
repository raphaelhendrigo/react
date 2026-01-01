import PropTypes from 'prop-types';

function ActionCard({ title, eyebrow, description, actionLabel, onAction, children, tone }) {
  return (
    <section className={`panel action-card ${tone ? `tone-${tone}` : ''}`}>
      <div className="card-header">
        <div>
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h3>{title}</h3>
          {description ? <p className="muted">{description}</p> : null}
        </div>
        {actionLabel && onAction ? (
          <button type="button" className="soft-button" onClick={onAction}>
            {actionLabel}
          </button>
        ) : null}
      </div>
      <div className="action-body">{children}</div>
    </section>
  );
}

ActionCard.propTypes = {
  title: PropTypes.string.isRequired,
  eyebrow: PropTypes.string,
  description: PropTypes.string,
  actionLabel: PropTypes.string,
  onAction: PropTypes.func,
  children: PropTypes.node,
  tone: PropTypes.string,
};

ActionCard.defaultProps = {
  eyebrow: '',
  description: '',
  actionLabel: '',
  onAction: null,
  children: null,
  tone: '',
};

export default ActionCard;
