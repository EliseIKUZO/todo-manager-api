import e from "express";
import prisma from "../config/db.js";

export const createTask = async (taskData, userId) => {
  return await prisma.task.create({
    data: {
      title: taskData.title,
      description: taskData.description,
      priority: taskData.priority || "Medium",
      userId: userId,
    },
  });

};

export const getAllTasks = async (userId) => {
  return await prisma.task.findMany({
    where: {
      userId: userId,
    },
  });
}

export const updateTask = async (taskId, taskData,userId) => {
  const existingTask =  await 
  prisma.task.findFirst({
    where: {id:Number(taskId),
    userId: userId,
  },
});
    if (!existingTask) {
      throw new Error("Task not found");
    }
    return await prisma.task.update({
      where: {
        id: Number(taskId),
      },
    data: {
      title: taskData.title,
      description: taskData.description,
      completed: taskData.completed,
      priority: taskData.priority,
    },
  });
};

export const deleteTask = async (id, userId) => {
  const existingTask = await prisma.task.findFirst({
    where: {
      id: Number(id),
      userId: userId,
    },
  });

  if (!existingTask) {
    throw new Error("Task not found");
  }

  return await prisma.task.delete({
    where: {
      id: Number(id),
    },
  });
};
