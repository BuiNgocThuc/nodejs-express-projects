import {Router} from "express";
import taskController from "../controllers";

const router = Router();

router.get('/', taskController.getTasks);
router.post('/', taskController.createTask);

export default router;