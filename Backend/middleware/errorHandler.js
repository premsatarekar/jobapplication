module.exports = (err, req, res, next) => {
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({
      message: "File bahut badi hai",
      errors: [{ field: "resume", message: "File 2MB se chhoti honi chahiye" }],
    });
  }
  if (err.code === "INVALID_FILE_TYPE") {
    return res.status(400).json({
      message: "Galat file type",
      errors: [{ field: "resume", message: err.message }],
    });
  }

  console.error(err);
  res.status(500).json({ message: "Server error, thodi der baad try karo" });
};