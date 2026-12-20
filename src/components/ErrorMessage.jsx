function ErrorMessage({ message }) {
  return (
    <p className="form-status form-status--error" role="alert">
      {message}
    </p>
  );
}

export default ErrorMessage;
