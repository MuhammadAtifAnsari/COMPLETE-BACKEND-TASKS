import express from 'express';
import postRoute from './routes/postRoute.js';
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());

app.use('/post', postRoute);






export default app;