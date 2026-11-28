const fs = require("fs");
const { validationResult } = require("express-validator");

module.exports = (req, res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  if (req.file) fs.unlink(req.file.path, () => {});

  const errors = result.array().map((e) => ({ field: e.path, message: e.msg }));
  res.status(400).json({ message: "Form me galtiyan hain", errors });
};