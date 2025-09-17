const Student = require('../models/student.model');

// Create Student
exports.createStudent = async (req, res) => {
    try {
        const student = new Student(req.body);
        const saved = await student.save();
        res.json(saved);
    } catch (err) {
        res.status(500).json({ message: 'Create failed', error: err });
    }
};

// Get all students
exports.getAllStudents = async (req, res) => {
    try {
        const data = await Student.find();
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: 'Fetch failed', error: err });
    }
};

// Get single student by ID
exports.getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        res.json(student);
    } catch (err) {
        res.status(500).json({ message: 'Fetch single failed', error: err });
    }
};

// Update student by ID
exports.updateStudent = async (req, res) => {
    try {
        const updated = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(updated);
    } catch (err) {
        res.status(500).json({ message: 'Update failed', error: err });
    }
};

// Delete student by ID
exports.deleteStudent = async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.json({ message: 'Delete successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Delete failed', error: err });
    }
};
