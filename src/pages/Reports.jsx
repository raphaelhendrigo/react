import { useMemo } from 'react';
import ErrorBanner from '../components/ErrorBanner';
import StatsStrip from '../components/StatsStrip';
import { useFetch } from '../hooks/useFetch';
import { getReportData } from '../services/api';

function Reports() {
  const { data, loading, error, refetch } = useFetch(getReportData, []);

  const accounts = useMemo(() => {
    if (!data) return [];
    return data.map((user) => ({
      id: user.id,
      name: user.company.name,
      city: user.address.city,
      contact: user.email,
      projects: Math.max(2, user.id + 1),
      risk: user.id % 3 === 0 ? 'Alta' : 'Baixa',
      segment: user.id % 2 === 0 ? 'Financeiro' : 'Varejo',
    }));
  }, [data]);

  const aggregates = useMemo(() => {
    if (!accounts.length) return [];
    const totalProjects = accounts.reduce((acc, curr) => acc + curr.projects, 0);
    const risky = accounts.filter((c) => c.risk === 'Alta').length;
    const avg = (totalProjects / accounts.length).toFixed(1);
    return [
      { label: 'Contas monitoradas', value: accounts.length, description: 'Dados da API /users' },
      { label: 'Projetos m\u00e9dios', value: avg, description: 'reduce para m\u00e9dia' },
      { label: 'Risco alto', value: risky, description: 'filter + length' },
    ];
  }, [accounts]);

  return (
    <section className="page-grid">
      <div className="panel">
        <div className="page-header">
          <h3>Insights executivos</h3>
          <button type="button" className="soft-button" onClick={refetch} disabled={loading}>
            Atualizar
          </button>
        </div>
        {loading && <p className="muted">Consultando API JSONPlaceholder...</p>}
        {error && <ErrorBanner message={error} onRetry={refetch} />}

        {!loading && !error && <StatsStrip stats={aggregates} />}
        <p className="helper">
          {'Os indicadores s\u00e3o derivados com useMemo para evitar c\u00e1lculos desnecess\u00e1rios.'}
        </p>
      </div>

      <div className="panel">
        <h3>{'Contas estrat\u00e9gicas'}</h3>
        {!loading && !error ? (
          <div className="table-scroll">
            <table width="100%">
              <thead>
                <tr>
                  <th align="left">Conta</th>
                  <th align="left">Cidade</th>
                  <th align="left">Projetos</th>
                  <th align="left">Segmento</th>
                  <th align="left">Risco</th>
                </tr>
              </thead>
              <tbody>
                {accounts.slice(0, 6).map((account) => (
                  <tr key={account.id}>
                    <td>
                      <strong>{account.name}</strong>
                      <span className="table-subtitle">{account.contact}</span>
                    </td>
                    <td>{account.city}</td>
                    <td>{account.projects}</td>
                    <td>{account.segment}</td>
                    <td>{account.risk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="muted">Sem dados ainda.</p>
        )}
        <p className="helper">
          {'A tabela mostra renderiza\u00e7\u00e3o de listas com map e uso de keys \u00fanicas.'}
        </p>
      </div>

      <div className="panel">
        <h3>{'Notas t\u00e9cnicas'}</h3>
        <p className="muted">
          {
            'O hook customizado useFetch centraliza loading, erro e dados. Isso simplifica a p\u00e1gina e evita duplica\u00e7\u00e3o de l\u00f3gica entre telas.'
          }
        </p>
        <div className="divider" />
        <p className="muted">
          {
            'Este painel tamb\u00e9m evidencia condicionais no React: mostramos loading, erro ou conte\u00fado dependendo do estado atual.'
          }
        </p>
      </div>
    </section>
  );
}

export default Reports;
