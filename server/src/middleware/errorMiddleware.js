export function notFound(req, res, _next) {
  res.status(404).json({
    success: false,
    message: "The requested API route was not found."
  });
}

export function errorHandler(error, _req, res, _next) {
  if (process.env.NODE_ENV !== "production") {
    console.error(error);
  }

  if (error instanceof SyntaxError && error.status === 400) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON in the request body.",
      errors: ["Request body must contain valid JSON."]
    });
  }

  if (error.name === "ValidationError") {
    const messages = error.errors
      ? Object.values(error.errors).map((item) => item.message)
      : [error.message];
    return res.status(400).json({
      success: false,
      message: "Please check the submitted information.",
      errors: messages
    });
  }

  if (error.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid task ID or data format.",
      errors: ["The submitted ID or date is not valid."]
    });
  }

  if (error.name === "MongoServerError" && error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "A task with this information already exists."
    });
  }

  if (
    error.name === "MongooseServerSelectionError"
    || error.name === "MongoServerSelectionError"
    || error.name === "MongoNetworkError"
    || error.name === "MongoNetworkTimeoutError"
  ) {
    return res.status(503).json({
      success: false,
      message: "The database is temporarily unavailable. Please try again."
    });
  }

  res.status(500).json({
    success: false,
    message: "Something went wrong. Please try again."
  });
}
