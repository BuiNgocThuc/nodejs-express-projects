import { Request, Response } from "express";
import taskService from "../services";


export const getTasks = async (req: Request, res: Response) => {
    try {
        const tasks = await taskService.getALlTasks();
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({message: 'Lỗi hệ thống khi lấy danh sách công việc'});
    }
}

export const createTask = async (req: Request, res: Response) => {
    try {
        const { description } = req.body;

        if (!description) {
            res.status(400).json({ message: 'Vui lòng nhập description' });
            return;
        }

        const newTask = await taskService.createTaskService(description);

        res.status(201).json(newTask);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi hệ thống khi tạo công việc mới' });
    }
}


export default { getTasks, createTask };