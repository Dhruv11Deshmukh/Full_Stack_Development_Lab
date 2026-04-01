const Student = require("../models/Student");

// CREATE
exports.createStudent = async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.json(student);
};

// READ
exports.getStudents = async (req, res) => {
  const students = await Student.find();
  res.json(students);
};

// UPDATE
exports.updateStudent = async (req, res) => {
  const updated = await Student.findOneAndUpdate(
    { rollNo: req.params.rollNo },
    req.body,
    { new: true }
  );
  res.json(updated);
};

// DELETE
exports.deleteStudent = async (req, res) => {
  await Student.findOneAndDelete({ rollNo: req.params.rollNo });
  res.json({ message: "Deleted successfully" });
};