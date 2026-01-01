import PropTypes from 'prop-types';

function Container({ children, pageTitle, pageSubtitle, pageTag }) {
  return (
    <main className="container">
      <div className="page-header">
        <div>
          <p className="eyebrow">Projeto final do curso</p>
          <h2>{pageTitle}</h2>
          {pageSubtitle ? <p className="muted">{pageSubtitle}</p> : null}
        </div>
        <div className="page-meta">
          <span className="pill">
            <span className="pill-dot" aria-hidden="true" />
            {pageTag}
          </span>
          <span className="helper">Atualizado localmente</span>
        </div>
      </div>
      {children}
    </main>
  );
}

Container.propTypes = {
  children: PropTypes.node,
  pageTitle: PropTypes.string,
  pageSubtitle: PropTypes.string,
  pageTag: PropTypes.string,
};

Container.defaultProps = {
  children: null,
  pageTitle: 'P\u00e1gina',
  pageSubtitle: '',
  pageTag: 'Atual',
};

export default Container;
