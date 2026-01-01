import PropTypes from 'prop-types';

function Footer({ author, note }) {
  return (
    <footer className="footer">
      <div>
        <strong>{author}</strong>
        <p className="muted">{note}</p>
      </div>
      <div className="helper">
        <span className="kbd">JSX</span>
        <span className="kbd">Componentes</span>
        <span className="kbd">Hooks</span>
        <span className="kbd">HTTP</span>
        <span className="kbd">Deploy</span>
      </div>
    </footer>
  );
}

Footer.propTypes = {
  author: PropTypes.string.isRequired,
  note: PropTypes.string.isRequired,
};

export default Footer;
