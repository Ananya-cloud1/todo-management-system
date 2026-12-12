const Task = require('../model/task');

// Show Add Task Form
exports.getAddTask = (req, res) => {

    res.render('task/addTask', {
        title: 'Add New Task'
    });

};


// Save New Task
exports.postAddTask = (req, res) => {

    const { title, description, teamMembers, assignmentDate } = req.body;

    // Check mandatory fields
    if (!title || !description || !teamMembers || !assignmentDate) {
        return res.send('All fields are mandatory!');
    }

    const task = new Task(
        title.trim(),
        description,
        teamMembers,
        assignmentDate
    );

    task.saveData((err) => {

        if (err) {
            return res.redirect('/add-task');
        }

        res.redirect('/');

    });

};


// View All Tasks
exports.getAllTasks = (req, res) => {

    Task.fetchData((taskArray) => {

        console.log("All Tasks:");
        console.log(taskArray);

        res.render('task/viewTask', {
            title: 'All Tasks',
            data: taskArray
        });

    });

};


// Show Edit Task Form
exports.getEditTask = (req, res) => {

    const id = req.params.id;

    Task.fetchData((taskArray) => {

        const task = taskArray.find(
            task => task.id === id
        );

        if (!task) {
            return res.send('Task not found!');
        }

        res.render('task/editTask', {
            title: 'Edit Task',
            data: task
        });

    });

};


// Update Task
exports.postEditTask = (req, res) => {

    const id = req.params.id;

    const { description, teamMembers, completionDate } = req.body;

    if (!description || !teamMembers || !completionDate) {
        return res.send('All fields are mandatory!');
    }

    const updatedData = {
        description,
        teamMembers,
        completionDate
    };

    Task.editData(id, updatedData, (err) => {

        if (err) {
            return res.send(err.message);
        }

        res.redirect('/');

    });

};


// Delete Task
exports.postDeleteTask = (req, res) => {

    const id = req.params.id;

    Task.deleteData(id, (err) => {

        if (err) {
            return res.send(err.message);
        }

        res.redirect('/');

    });

};