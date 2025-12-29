import PropTypes from 'prop-types';

function EmptyState({ message }) {
  return (
    <div className="panel">
      <p role="status" className="muted">
        {message}
      </p>
    </div>
  );
}

EmptyState.propTypes = {
  message: PropTypes.string.isRequired,
};

export default EmptyState;
