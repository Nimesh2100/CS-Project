import express from 'express';
import cors from 'cors';
import userRouter from './routes/userRoutes.js';
import teaVarietyRouter from './routes/teaVarietyRoutes.js';


const app = express();
const port = 3000;

app.use(cors());
app.use(express.json()); // crucial to parse JSON from frontend

app.use('/api/user', userRouter);
app.use("/uploads", express.static("uploads")); // serve images
app.use('/api/tea-variety', teaVarietyRouter);

app.get('/', (req, res) => {
  res.status(200).send("Server is running");
});

app.listen(port, () => console.log(`Example app listening on port ${port}!`));
