import { productModel } from '../model/model.js'

export const addProductController = async (req, res) => {
    const { title, price, category } = req.body;
    const { pic } = req.files;
    await pic.mv("uploads/" + pic?.name)
    const data = new productModel({ title, price, category, pic: pic?.name })
    const result = await data.save()
    res.json({
        success: true,
        code: 200,
        message: "product addedd successfully",
        result
    })
}

export const getProductcontroller = async (req, res) => {
    try {
        const data = await productModel.find()

        res.json({
            success: true,
            code: 200,
            message: 'data mil rha h ..',
            error: false,
            result: data

        })
    } catch (error) {
        res.json({
            success: false,
            code: 400,
            message: 'data nhi mil rha h ..',
            error: true
        })
    }
}

export const delProductController = async (req, res) => {
    const { _id } = req.params
    try {
        const data = await productModel.deleteOne({ _id })
        res.json({
            success: true,
            code: 200,
            message: 'data delete ho gya ..',
            result: data,
            error: false
        })

    } catch (error) {
        res.json({
            success: false,
            code: 400,
            message: 'data delete nhi hua ..',
            error: true
        })
    }
}

export const editProductController = async (req, res) => {
    const { _id } = req.params
    const { title, price, category } = req.body
    try {
        const { pic } = req.files
        await pic.mv('uploads/'+ pic?.name)
        const data = await productModel.updateOne({ _id }, { title, price, category, pic: pic?.name })
        res.json({
            success: true,
            code: 200,
            message: "data updated successfully ....",
            result: data
        })
    } catch (error) {
        res.json({
            success: false,
            code: 400,
            message: "data not updated...",
            result: []
        })
    }

}