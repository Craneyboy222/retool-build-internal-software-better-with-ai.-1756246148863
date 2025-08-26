import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  return (
    <div
      role="alert"
      className={classNames('alert', `alert-${type}`, 'p-4', 'rounded', 'flex', 'items-center', 'justify-between')}
    >
      <span>{message}</span>
      {onClose && (
        <button onClick={onClose} aria-label="Close alert" className="ml-4">
          <Icon name="close" />
        </button>
      )}
    </div>
  );
};

Alert.propTypes = {
  type: PropTypes.oneOf(['success', 'error', 'warning', 'info']).isRequired,
  message: PropTypes.string.isRequired,
  onClose: PropTypes.func,
};

export default Alert;
