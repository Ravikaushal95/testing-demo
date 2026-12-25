import { usersModel } from '../model/model.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
export const registerController = async (req, res) => {
    const { name, email, phone, password } = req.body

    const isExists = await usersModel.findOne({ email })
    if (isExists) {
        res.json({
            success: false,
            code: 400,
            message: 'this email is alredy exists',
            result: isExists
        })
    } else {
        const hashPassword = await bcrypt.hash(password, 10)
        const data = new usersModel({ name, email, phone, password: hashPassword })
        const result = await data.save()
        res.json({
            success: true,
            code: 200,
            message: 'User register successfully..',
            result
        })
    }

}

export const loginController = async (req, res) => {
    const { email, password } = req.body
    const isExists = await usersModel.findOne({ email })
    if (isExists) {
        const isMatch = await bcrypt.compare(password, isExists.password)
        if (isMatch) {
            const token = jwt.sign({ _id: isExists._id }, `${process.env.JWT_SECRET_CODE}`, { expiresIn: '12h' })
            res.json({
                success: true,
                code: 200,
                message: 'User login successfully..',
                token,
                result: isExists

            })
        } else {
            res.json({
                success: false,
                code: 400,
                message: 'Please enter correct password..',
                result: []

            })
        }
    } else {
        res.json({
            success: false,
            code: 400,
            message: "User don't.. exists..",
            result: []
        })
    }
}

