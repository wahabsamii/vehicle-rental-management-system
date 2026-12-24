import 'dotenv/config';
import express from 'express';
import dbConnect from './config/db.js';
import authRoutes from './routes/auth.routes.js'
import cookieParser from 'cookie-parser';
import connectCloudinary from './config/cloudinary.js';
import cors from 'cors';

const app = express();

// CORS CONFIGURATION
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

// Middleware
app.use(express.json());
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
