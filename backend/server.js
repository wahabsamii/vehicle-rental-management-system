import 'dotenv/config';
import express from 'express';
import dbConnect from './config/db.js';
import authRoutes from './routes/auth.routes.js'
import cookieParser from 'cookie-parser';
import connectCloudinary from './config/cloudinary.js';

const app = express();
app.use(cookieParser());

dbConnect();
connectCloudinary();

app.get('/', (req,res) => {
    res.json({
        success: true,
        message: 'API is working'
    });
});

app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log('Server is running at:', PORT);
});
