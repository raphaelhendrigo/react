import PropTypes from 'prop-types';

function ErrorBanner({ message, onRetry }) {
  return (
    <div className="panel error-banner" role="alert">
      <strong>Erro:</strong>
      <p className="muted">{message}</p>
      {onRetry ? (
        <button type="button" className="soft-button" onClick={onRetry}>
          Tentar novamente
        </button>
      ) : null}
    </div>
  );
}

ErrorBanner.propTypes = {
  message: PropTypes.string.isRequired,
  onRetry: PropTypes.func,
};

ErrorBanner.defaultProps = {
  onRetry: null,
};

export default ErrorBanner;
