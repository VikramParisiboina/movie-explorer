export function Loading() {
  return <div className="status"><span className="spinner" />Loading movies...</div>;
}
export function ErrorMessage({ message }) {
  return <div className="error-message"><strong>Something went wrong.</strong><p>{message}</p><small>Check your API key and internet connection, then refresh.</small></div>;
}
