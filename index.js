import express from "express";

const app = express();

app.use(express.json());

const tasks = [
    { id: 1, title: "Task 1", completed: false },
    { id: 2, title: "Task 2", completed: true },
    { id: 3, title: "Task 3", completed: false },
    { id: 4, title: "Task 4", completed: true }
];

app.get("/tasks", (req, res) => {
    res.status(200).json(tasks);
});

const sendError = (res, status, message) => {
    res.status(status).json({ error: message });
};

// get a specific task by id

app.get("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find(task => task.id === id);
    if (!task) {
        return sendError(res, 404, "Task not found")
    }
    res.status(200).json(task);
});

// create a new task

app.post("/tasks", (req, res) => {
    const newTask = {
        id: tasks.length > 0 ? Math.max(...tasks.map(task => task.id)) + 1 : 1,
        title: req.body.title,
        completed: req.body.completed
    };
    tasks.push(newTask);
    res.status(201).json({
        message: "Task created successfully",
        task: newTask
    })
});

// update a task by id

app.put("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const taskIndex = tasks.findIndex(task => task.id === id);

    if(taskIndex === -1) {
        return res.status(404).json({message: "Task not found"});
    }
    const updatedTask = {
        id: id,
        title: req.body.title,
        completed: req.body.completed
    }
    tasks[taskIndex] = updatedTask;

    res.status(200).json({
        message: "Task updated successfully",
        task: updatedTask
    });
});

// partially update a task by id

app.patch("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find(task => task.id === id);

    if(!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }
    // Update the task with the provided fields
    Object.assign(task, req.body);
    res.json({
        message: "Task updated successfully",
        task: task
    });
});

// delete a task by id

app.delete("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const taskIndex = tasks.findIndex(task => task.id === id);
    if(taskIndex === -1) {
        return res.status(404).json({message: "Task not found"})
    
    }
    const deletedTask = tasks.splice(taskIndex, 1);
    res.status(200).json({
        message: "Task deleted successfully",
        task: deletedTask[0]
    });
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});