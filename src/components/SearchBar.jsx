import PropTypes from 'prop-types';

function SearchBar({ filters, onFiltersChange, onSubmit, onReset }) {
  const handleChange = (event) => {
    const { name, value } = event.target;
    onFiltersChange({ ...filters, [name]: value });
  };

  return (
    <form
      className="panel search-bar"
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <div className="form-row">
        <div>
          <label htmlFor="term">{'Buscar solu\u00e7\u00e3o'}</label>
          <input
            id="term"
            name="term"
            type="search"
            placeholder="Digite um projeto, cliente ou squad"
            value={filters.term}
            onChange={handleChange}
          />
          <p className="helper">Use o termo para filtrar por iniciativa ou cliente.</p>
        </div>
        <div>
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={filters.status} onChange={handleChange}>
            <option value="all">Todos</option>
            <option value="completed">Entregues</option>
            <option value="pending">{'Em evolu\u00e7\u00e3o'}</option>
          </select>
          <p className="helper">
            {'Filtragem r\u00e1pida por est\u00e1gio do portf\u00f3lio.'}
          </p>
        </div>
      </div>

      <div className="inline-actions">
        <button type="submit">Aplicar filtros</button>
        <button type="button" className="soft-button" onClick={onReset}>
          Limpar
        </button>
      </div>
    </form>
  );
}

SearchBar.propTypes = {
  filters: PropTypes.shape({
    term: PropTypes.string,
    status: PropTypes.string,
  }).isRequired,
  onFiltersChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
};

export default SearchBar;
