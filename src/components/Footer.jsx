import PropTypes from 'prop-types';

function Footer({ author, note }) {
  return (
    <footer className="footer">
      <div>
        <strong>{author}</strong>
        <p className="muted">{note}</p>
      </div>
      <div className="helper">
        <span className="kbd">Cloud</span>
        <span className="kbd">Dados</span>
        <span className="kbd">IA</span>
        <span className="kbd">App</span>
        <span className="kbd">SecOps</span>
      </div>
    </footer>
  );
}

Footer.propTypes = {
  author: PropTypes.string.isRequired,
  note: PropTypes.string.isRequired,
};

export default Footer;
