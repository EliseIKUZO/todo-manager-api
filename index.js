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

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
