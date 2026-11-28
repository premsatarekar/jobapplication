const fs = require("fs");
const path = require("path");
const pool = require("../config/db");

// POST: form submit
exports.createApplication = async (req, res, next) => {
  const { fullName, email, phone, experience, noticePeriod, coverLetter } = req.body;

  try {
    await pool.query(
      `INSERT INTO applications
       (full_name, email, phone, experience, notice_period, resume_path, cover_letter)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [fullName, email, phone, experience, noticePeriod, req.file.filename, coverLetter || null]
    );
    res.status(201).json({ message: "Application submit ho gayi!" });
  } catch (err) {
    if (req.file) fs.unlink(req.file.path, () => {});

    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "Is email se already apply ho chuka hai",
        errors: [{ field: "email", message: "Ye email already registered hai" }],
      });
    }
    next(err);
  }
};

// GET: saari applications (JSON)
exports.getApplications = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, full_name AS fullName, email, phone, experience,
              notice_period AS noticePeriod, cover_letter AS coverLetter,
              created_at AS createdAt
       FROM applications ORDER BY created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

// GET: resume ki binary PDF (frontend isse Blob me receive karega)
exports.getResume = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      "SELECT resume_path FROM applications WHERE id = ?",
      [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ message: "Application nahi mili" });

    const filePath = path.join(__dirname, "..", "uploads", rows[0].resume_path);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: "Resume file nahi mili" });
    }

    res.setHeader("Content-Type", "application/pdf");
    res.sendFile(filePath);
  } catch (err) {
    next(err);
  }
};