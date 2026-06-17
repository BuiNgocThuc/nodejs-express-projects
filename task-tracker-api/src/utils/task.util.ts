import {Task} from "../models";
import fs from 'fs/promises';
import path from "path";

const dataFilePath = path.join(process.cwd(), 'src', 'data', 'tasks-data.json');

export const readTasks = async (): Promise<Task[]> => {
    const data = await fs.readFile(dataFilePath, 'utf-8');
    return JSON.parse(data);
}

export const writeTasks = async (tasks: Task[]): Promise<void> => {
    await fs.writeFile(dataFilePath, JSON.stringify(tasks, null, 2));
}