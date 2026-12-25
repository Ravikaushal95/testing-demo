import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    password: { type: String, required: true },
})

export const usersModel = mongoose.model('users',userSchema)

const productSchema = new mongoose.Schema({
    title: { type: String, required: true, unique: true  },
    price: { type: String, required: true},
    category: { type: String, required: true },
    pic: { type: String, required: true }
})

export const productModel = mongoose.model('product-list',productSchema)