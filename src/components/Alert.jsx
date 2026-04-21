export default function Alert({ type, message, onClose }) {
  if (!message) return null;
  
  const types = {
    success: 'alert-success',
    error: 'alert-error',
    info: 'alert-info'
  };
  
  return (
    <div className={`alert ${types[type] || 'alert-info'}`}>
      {message}
      {onClose && (
        <button onClick={onClose} style={{ float: 'right', background: 'none', border: 'none', cursor: 'pointer' }}>
          ×
        </button>
      )}
    </div>
  );
}