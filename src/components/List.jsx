import PropTypes from 'prop-types';
import EmptyState from './EmptyState';

function List({ items, renderItem, emptyLabel }) {
  if (!items || items.length === 0) {
    return <EmptyState message={emptyLabel} />;
  }

  return <div className="list-grid">{items.map(renderItem)}</div>;
}

List.propTypes = {
  items: PropTypes.arrayOf(PropTypes.any),
  renderItem: PropTypes.func.isRequired,
  emptyLabel: PropTypes.string,
};

List.defaultProps = {
  items: [],
  emptyLabel: 'Nenhum resultado encontrado.',
};

export default List;
