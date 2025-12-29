import PropTypes from 'prop-types';
import styles from '../styles/StatusBadge.module.css';

const STATUS_MAP = {
  completed: { label: 'Entregue', tone: styles.active },
  pending: { label: 'Em evolu\u00e7\u00e3o', tone: styles.pending },
  blocked: { label: 'Risco', tone: styles.blocked },
};

function StatusBadge({ status }) {
  const badge = STATUS_MAP[status] ?? STATUS_MAP.pending;
  return <span className={`${styles.badge} ${badge.tone}`}>{badge.label}</span>;
}

StatusBadge.propTypes = {
  status: PropTypes.oneOf(['completed', 'pending', 'blocked']).isRequired,
};

export default StatusBadge;
