import {Task} from "../models";
import {readTasks, writeTasks} from "../utils";

export const getALlTasks = async (): Promise<Task[]> => {
    return await readTasks();
}


export const createTaskService = async (description: string): Promise<Task> => {
    const tasks = await readTasks();

    const newTask: Task = {
        id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
        description,
        status: 'todo',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };

    tasks.push(newTask);
    await writeTasks(tasks);

    return newTask;
};


export default { createTaskService, getALlTasks };