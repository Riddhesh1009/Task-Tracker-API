const { Task, User } = require('../models/index');
const { Op } = require('sequelize');

// Create Task
exports.createTask = async (req, res) => {
  try {
    const { title, description, dueDate, teamId, assignedToId } = req.body;
    const task = await Task.create({ title, description, dueDate, TeamId: teamId, assignedToId });
    return res.status(201).json(task);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// Get Tasks with Query Options (Search, Filter, Sort)
exports.getTasks = async (req, res) => {
  try {
    const { status, search, sortBy, order } = req.query;
    let whereCondition = {};

    // 1. Status Filtering
    if (status) {
      whereCondition.status = status;
    }

    // 2. Text Search (Title or Description)
    if (search) {
      whereCondition[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } }, // iLike is case-insensitive in Postgres
        { description: { [Op.iLike]: `%${search}%` } }
      ];
    }

    // 3. Sorting Engine
    const sortField = sortBy || 'createdAt';
    const sortOrder = order || 'DESC';

    const tasks = await Task.findAll({
      where: whereCondition,
      order: [[sortField, sortOrder]],
      include: [
        { model: User, as: 'Assignee', attributes: ['id', 'name', 'email'] }
      ]
    });

    return res.status(200).json(tasks);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// Update Task State (Assign user, mark complete, etc)
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const [updatedRows] = await Task.update(req.body, { where: { id } });
    
    if (updatedRows === 0) return res.status(404).json({ message: 'Task not found' });
    
    const updatedTask = await Task.findByPk(id);
    return res.status(200).json(updatedTask);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};