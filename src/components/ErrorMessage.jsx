const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="um-error">

      <h2>⚠ Something went wrong</h2>

      <p>{message}</p>

      <button
        className="um-retry-btn"
        onClick={onRetry}
      >
        Retry
      </button>

    </div>
  );
};

export default ErrorMessage;