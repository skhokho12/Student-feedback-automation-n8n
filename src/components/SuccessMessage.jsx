function SuccessMessage({ message }) {
  return (
    <p className="form-status form-status--success" role="status">
      {message}
    </p>
  );
}

export default SuccessMessage;
