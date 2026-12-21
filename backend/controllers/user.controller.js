import User from "../model/user.model";
import bcrypt from 'bcryptjs';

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

        return res.json({
            success: true,
            user
        });
    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })
    }
}