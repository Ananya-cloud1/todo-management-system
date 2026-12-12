const express = require('express');

const router = express.Router();

const taskController = require('../controller/taskController');

// View All Tasks
router.get('/', taskController.getAllTasks);

// Add Task
router.get('/add-task', taskController.getAddTask);
router.post('/add-task', taskController.postAddTask);

// Edit Task
router.get('/edit-task/:id', taskController.getEditTask);
router.post('/update-task/:id', taskController.postEditTask);

// Delete Task
router.post('/delete-task/:id', taskController.postDeleteTask);

module.exports = router;