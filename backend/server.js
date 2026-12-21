import 'dotenv/config';
import express from 'express';
import dbConnect from './config/db.js';

const app = express();

dbConnect();

app.get('/', (req,res) => {
    res.json({
        success: true,
        message: 'API is working'
    })
})

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log('Server is running at:', PORT);
});
