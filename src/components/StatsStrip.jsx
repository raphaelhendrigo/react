import PropTypes from 'prop-types';

function StatsStrip({ stats }) {
  return (
    <div className="stats-grid">
      {stats.map((item) => (
        <div key={item.label} className="panel stat-card">
          <p className="muted">{item.label}</p>
          <h2>{item.value}</h2>
          <p className="helper">{item.description}</p>
        </div>
      ))}
    </div>
  );
}

StatsStrip.propTypes = {
  stats: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string,
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      description: PropTypes.string,
    }),
  ).isRequired,
};

export default StatsStrip;
