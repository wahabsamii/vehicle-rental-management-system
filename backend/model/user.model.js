import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    name:{type: String, required: true},
    email: {type: String, required: true},
    password: {type: String, required: true},
    role:{type: String, enum:['admin', 'user'], default: 'user'},
    image:{type: String, default: ''},
    phone: {type: Number, required: true}
});

const User = mongoose.model('User', userSchema);
export default User;