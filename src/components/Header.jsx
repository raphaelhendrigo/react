import PropTypes from 'prop-types';

function Header({ title, subtitle, navItems, active, onNavigate, children }) {
  return (
    <header className="topbar">
      <div className="brand">
        <p className="eyebrow">IFSC · Programacao Frontend</p>
        <h1>{title}</h1>
        <p className="muted">{subtitle}</p>
        <div className="chip-row">
          <span className="badge">React</span>
          <span className="badge">JSX</span>
          <span className="badge">Hooks</span>
          <span className="badge badge-outline">HTTP</span>
          <span className="badge badge-outline">CSS</span>
          {children}
        </div>
      </div>

      <nav className="nav" aria-label={'Secoes do projeto'}>
        {navItems.map((item) => (
          <button
            key={item.key}
            type="button"
            className={active === item.key ? 'nav-link active' : 'nav-link'}
            aria-current={active === item.key ? 'page' : undefined}
            onClick={() => onNavigate(item.key)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}

Header.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  navItems: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string,
      label: PropTypes.string,
    }),
  ).isRequired,
  active: PropTypes.string.isRequired,
  onNavigate: PropTypes.func.isRequired,
  children: PropTypes.node,
};

Header.defaultProps = {
  subtitle: '',
  children: null,
};

export default Header;
