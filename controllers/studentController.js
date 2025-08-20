// controllers/studentController.js
const studentService = require("../services/studentService");

exports.getAll = async (req, res) => {
  const students = await studentService.getAllStudents();
  res.render("index", { students });
};

exports.showCreateForm = (req, res) => {
  res.render("new");
};

exports.create = async (req, res) => {
  await studentService.createStudent(req.body);
  res.redirect("/");
};

exports.showEditForm = async (req, res) => {
  const student = await studentService.getStudentById(req.params.id);
  res.render("edit", { student });
};

exports.update = async (req, res) => {
  await studentService.updateStudent(req.params.id, req.body);
  res.redirect("/");
};

exports.delete = async (req, res) => {
  await studentService.deleteStudent(req.params.id);
  res.redirect("/");
};
