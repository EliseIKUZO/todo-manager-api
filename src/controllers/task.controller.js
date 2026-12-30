import { createTask, getAllTasks, updateTask, deleteTask } from "../services/task.service.js";

export const createTaskController = async (req, res) => {
  try {
    const task = await createTask(req.body, req.user.id);

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllTasksController = async (req, res) => {
  try {
    const tasks = await getAllTasks(req.user.id); 
    res.status(200).json({
      success: true,
      message: "Tasks retrieved successfully",
      tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const updateTaskController = async (req, res) => {
  try{
const task = await updateTask(req.params.id, req.body, req.user.id);
    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteTaskController = async (req, res) => {
  try{
    await deleteTask(req.params.id, req.user.id);
    
    res.status(200).json({
      success:true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
