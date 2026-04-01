const express = require("express");
const router = express.Router();

const {
  createStudent,
  getStudents,
  updateStudent,
  deleteStudent
} = require("../controllers/studentController");

router.post("/", createStudent);
router.get("/", getStudents);
router.put("/:rollNo", updateStudent);
router.delete("/:rollNo", deleteStudent);

module.exports = router;