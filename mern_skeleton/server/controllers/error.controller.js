function handleError(req, res) {
  return res.status(400).json({ error: "Request could not be processed" });
}
function getErrorMessage(err) {
  if (err?.code === 11000) {
    return "A record with that value already exists";
  }
  if (err?.errors) {
    const firstError = Object.values(err.errors)[0];
    if (firstError?.message) {
      return firstError.message;
    }
  }
  return err?.message || "Request could not be processed";
}
export default {
  handleError: handleError,
  getErrorMessage: getErrorMessage,
};
