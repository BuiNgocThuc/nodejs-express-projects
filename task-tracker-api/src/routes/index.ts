import {Router} from "express";
import taskRoutes from "./task.routes";

const rootRouter = Router();

rootRouter.use('/tasks', taskRoutes);

export default rootRouter;