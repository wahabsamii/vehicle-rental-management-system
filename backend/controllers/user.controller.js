import User from "../model/user.model.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const register = async(req, res) => {
    try {
        const {name, email, phone, password} = req.body;

        if (!name || !email || !phone || !password) {
            return res.json({
                success: false,
                message: 'All fields are required!'
            });
        }

        const user = await User.find({ email });

        if (user) {
            return res.json({
                success: false,
                message: 'your account is already available please login'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            phone
        });

        await newUser.save();

        return res.json({
            success: true,
            message: 'Account has been created!'
        })
    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })
    }
}

export const Login = async(req, res) => {
    try {
        const {email, password} = req.body;

        if(!email || !password){
            return res.json({
                success: false,
                message: 'All feilds are required!'
            });
        }

        const user = await User.find({ email });
        if (!user) {
            return res.json({
                success: false,
                message: 'Invalid email'
            });
        }

        const comparePassword = await bcrypt.compare(password, user.password);
        if (!comparePassword) {
            return res.json({
                success: false,
                message: 'Invalid Password!'
            });
        }

        const token = await jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '7d'});

        res.cookie('access_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: '/'
        });

        return res.json({
            success: true,
            message: 'Login successful',
            user
        });
        
    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })
    }
}