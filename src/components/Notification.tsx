import React from 'react';
import PropTypes from 'prop-types';

interface NotificationProps {
  title: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, message, type, onClose }) => {
  return (
    <div
      role="alert"
      className={`notification notification-${type} p-4 mb-4 rounded shadow-md flex justify-between items-center`}
    >
      <div>
        <strong>{title}</strong>
        <p>{message}</p>
      </div>
      <button onClick={onClose} aria-label="Close notification">
        <Icon name="close" />
      </button>
    </div>
  );
};

Notification.propTypes = {
  title: PropTypes.string.isRequired,
  message: PropTypes.string.isRequired,
  type: PropTypes.oneOf(['success', 'error', 'info', 'warning']).isRequired,
  onClose: PropTypes.func.isRequired,
};

export default Notification;
