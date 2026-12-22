import mongoose from 'mongoose';

const dbConnect = async() => {
    try {
        const connect = mongoose.connect(process.env.MONGO_URI);
        if (connect) {
            console.log('Database Connected!');
        }
    } catch (error) {
        console.log(error.message);
    }
}

export default dbConnect;