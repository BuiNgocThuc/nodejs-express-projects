import express, { Request, Response} from "express";
import rootRouter from "./routes";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/api/v1', rootRouter);

app.get('/', (req: Request, res: Response) => {
    res.send('Task Tracker API đang hoạt động!');
});

app.listen(PORT, () => {
    console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
});