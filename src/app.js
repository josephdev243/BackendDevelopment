import express from "express";
import userRouter from './routes/user.route.js';

const app = express();

// 🔹 Middleware MUST come before routes
app.use(express.json());

// Mount user routes
app.use('/api/users', userRouter);

export default app;
