var express = require('express');
var router = express.Router();
var Task = require('../models/task');

// Display all tasks
router.get('/', async function(req, res, next) {
    try {
        var tasks = await Task.find();

        res.render('tasks', {
            title: 'My Tasks',
            tasks: tasks
        });
    } catch (err) {
        next(err);
    }
});

// Display the add task page
router.get('/add', function(req, res) {
    res.render('add-task', { title: 'Add Task' });
});

// Save a new task to MongoDB
router.post('/add', async function(req, res, next) {
    try {
        var task = new Task({
            taskName: req.body.taskName,
            description: req.body.description,
            status: req.body.status
        });

        await task.save();
        res.redirect('/tasks');

    } catch (err) {
        next(err);
    }
});

// Display the edit task page
router.get('/edit/:id', async function(req, res, next) {
    try {
        var task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).send('Task not found');
        }

        res.render('edit-task', {
            title: 'Edit Task',
            task: task
        });

    } catch (err) {
        next(err);
    }
});

// Save changes to an existing task
router.post('/edit/:id', async function(req, res, next) {
    try {
        var task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).send('Task not found');
        }

        task.taskName = req.body.taskName;
        task.description = req.body.description;
        task.status = req.body.status;

        await task.save();
        res.redirect('/tasks');

    } catch (err) {
        next(err);
    }
});

// Delete a task from the database
router.post('/delete/:id', async function(req, res, next) {
    try {
        var task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).send('Task not found');
        }

        res.redirect('/tasks');
    } catch (err) {
        next(err);
    }
});

module.exports = router;