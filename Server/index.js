import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import connectDB from './config/mongoDB.js'
import clientRouter from './routes/clientRoute.js';
import adminRouter from './routes/adminRoute.js';
import ordersRouter from './routes/ordersRoute.js';
import notesRouter from './routes/notesRoute.js';



dotenv.config();



const app = express();
const port = process.env.PORT || 4000;
connectDB();


app.use(express.json());
app.use(cors({ credentials: true }));
app.use(cookieParser())

app.use('/rid/admin', adminRouter);
app.use('/rid/client', clientRouter);
app.use('/rid/orders', ordersRouter );
app.use('/rid/notes', notesRouter);



app.listen(port, () =>{
    console.log(`server running ${port}`);
    
})