const router = require("express").Router();
const upload = require("../middleware/upload");
const validate = require("../middleware/validate");
const adminAuth = require("../middleware/adminAuth");
const { applicationRules } = require("../validators/applicationValidator");
const {
  createApplication,
  getApplications,
  getResume,
} = require("../controllers/applicationController");

router.post("/", upload, applicationRules, validate, createApplication); // public
router.get("/", adminAuth, getApplications);                             // admin
router.get("/:id/resume", adminAuth, getResume);                         // admin

module.exports = router;