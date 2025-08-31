import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import adminModel from '../models/adminModel';



export const register = async (req, res) => {
    const {name , phone, password } = req.body;

    if(!name || !phone || !password) {
        return res.json ({success: false , message : 'Please, insure you have entered all fields!'})
    }

    try {

    
        const adminExist = await adminModel.findOne({phone})
        if (adminExist) {
            return res.json({success: false , message: 'Admin already exists!'})
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const admin = new adminModel({name, phone, password: hashedPassword});
        await admin.save();

        const token = jwt.sign({id: admin._id}, process.env.MY_SECRET, {expiresIn: "3d"})

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 3 * 24 * 60 * 60 * 1000
        })
         
        res.json({success: true})


    } catch (error) {
        console.log(error);
        res.json({success : false , message : error.message})   
    }
}


export const login = async (req, res) => {
    const {phone, password} = req.body
    if (!phone || !password) {
        return res.json({success: false , message : 'Missing Detailes'})
    }
    user

    try {

        const admin = await adminModel.findOne({phone})
        if (!admin) {
            return res.json({success: false , message: 'No admin with the given phone. Please try to enter correct phone!'})
        }

        const isHim = await bcrypt.compare(password, admin.password)

        if (!isHim) {
           return res.json({ success: false, message: "Invalid phone or password" });

        }

        const token = jwt.sign({id: admin._id}, process.env.MY_SECRET, {expiresIn: "3d"})

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 3 * 24 * 60 * 60 * 1000
        })



        res.json({success: true,message : "You logged in successfully!"})

        
    } catch (error) {
        console.log(error);
        res.json({success : false , message : error.message}) 
    }
}


export const logout = async (req, res) => {

    try {
       res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        maxAge: 3 * 24 * 60 * 60 * 1000
    })

    res.json({success: true, message : "Logged Out!"}) 
    } catch (error) {
        console.log(error);
        res.json({success : false , message : error.message}) 
    }
    
}