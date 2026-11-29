export function getErrorMessage(err) {
  if (err?.response?.data?.message) {
    return err.response.data.message
  }
  if (!err?.response) {
    return 'Cannot reach the server. Is the backend running?'
  }
  return 'Something went wrong. Please try again.'
}
