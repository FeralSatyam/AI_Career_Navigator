import express from "express";
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import userRouter from "./routes/users.js";
import itemsRouter from "./routes/items.js";
import cors from 'cors';

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT;
const frontendOrigin = process.env.FRONTEND_URI?.replace(/\/+$/, '');
const allowedOrigins = frontendOrigin ? [frontendOrigin] : [];


app.use(cors({
    origin: allowedOrigins,
    credentials: true
}))
app.use(express.json());
app.use('/users', userRouter);
app.use('/items', itemsRouter);

app.listen(PORT, () => {
    console.log(`Server running in ${PORT}`);    
})