import PropTypes from 'prop-types';

function Deploy({ siteUrl, bucketName, projectId }) {
  return (
    <section className="page-grid">
      <div className="panel hero-card">
        <h2>Modulo VIII - Deploy e conclusao</h2>
        <p className="muted">
          Publicacao estatica no Google Cloud Platform (Cloud Storage) para entrega do projeto.
        </p>
        <div className="deploy-link">
          <span className="status-pill success">Link publicado</span>
          <a href={siteUrl} target="_blank" rel="noreferrer">
            {siteUrl}
          </a>
        </div>
        <p className="helper">Bucket: {bucketName} | Projeto: {projectId}</p>
      </div>

      <div className="panel">
        <h3>Passo a passo de publicacao</h3>
        <ol className="step-list">
          <li>Gerar o build da aplicacao com Vite.</li>
          <li>Sincronizar a pasta dist com o bucket do GCP.</li>
          <li>Compartilhar o link publico com o professor.</li>
        </ol>
        <div className="code-block">
          <pre>
            <code>{`npm run build\ngcloud storage rsync -r dist gs://${bucketName}`}</code>
          </pre>
        </div>
      </div>

      <div className="panel">
        <h3>Checklist final</h3>
        <ul className="list">
          <li>Layout responsivo validado em desktop e mobile.</li>
          <li>Projetos praticos funcionando (jogos, todo, quotes).</li>
          <li>Persistencia local testada com localStorage.</li>
          <li>Deploy concluido no Google Cloud Storage.</li>
        </ul>
      </div>
    </section>
  );
}

Deploy.propTypes = {
  siteUrl: PropTypes.string.isRequired,
  bucketName: PropTypes.string.isRequired,
  projectId: PropTypes.string.isRequired,
};

export default Deploy;
