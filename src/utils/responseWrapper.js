const success = (data, message = 'Success', statusCode = 200) => ({
  success: true,
  message,
  data,
  statusCode
});

const error = (message = 'Error', statusCode = 500, errors = null) => ({
  success: false,
  message,
  errors,
  statusCode
});

module.exports = { success, error };