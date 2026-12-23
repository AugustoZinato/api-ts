import express, { type Request, type Response , type NextFunction} from "express";
import healthCheck from "./routes/healthCheck";
import userRoutes from "./routes/userRoutes";

const app = express();
app.use(express.json());

app.use('/health-check', healthCheck);

app.use("/users", userRoutes);

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  res.status(400).json({ error: "SERVER INTERNAL ERROR" });
});

export default app;
