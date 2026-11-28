const { body } = require("express-validator");

const NOTICE_PERIODS = ["Immediate", "15 days", "30 days", "60 days", "90 days"];

exports.applicationRules = [
  body("fullName")
    .trim()
    .isLength({ min: 3, max: 100 }).withMessage("Name 3 se 100 characters ka ho")
    .matches(/^[a-zA-Z\s.]+$/).withMessage("Name me sirf letters allowed hain"),

  body("email")
    .trim()
    .isEmail().withMessage("Valid email daalo")
    .customSanitizer((v) => v.toLowerCase()),

  body("phone")
    .trim()
    .matches(/^[6-9]\d{9}$/).withMessage("Valid 10 digit Indian mobile number daalo"),

  body("experience")
    .isFloat({ min: 0, max: 50 }).withMessage("Experience 0 se 50 ke beech ho"),

  body("noticePeriod")
    .isIn(NOTICE_PERIODS).withMessage("Valid notice period select karo"),

  body("coverLetter")
    .optional({ values: "falsy" })
    .isLength({ max: 1000 }).withMessage("Max 1000 characters"),

  body("resume").custom((_, { req }) => {
    if (!req.file) throw new Error("Resume upload karna zaroori hai");
    return true;
  }),
];