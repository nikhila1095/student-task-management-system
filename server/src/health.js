export function createHealthHandler(connection) {
  return (_req, res) => {
    const databaseReady = connection.readyState === 1;
    res.status(databaseReady ? 200 : 503).json({
      success: databaseReady,
      message: databaseReady
        ? "Student Task API is running"
        : "Student Task API is running, but the database is unavailable"
    });
  };
}
