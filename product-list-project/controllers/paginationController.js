import { productModel } from '../model/model.js';

export const getPaginationController = async (req, res) => {
    const { page, limit, search = " " } = req.query
    const skip = (limit * page) - limit;
    let filter = {}
    if (search.trim().length > 0) {
        filter.title = { $regex: search, $options: "i" }
    }
    const data = await productModel.find(filter).limit(limit).skip(skip)
    const totalRecord = await productModel.countDocuments(filter)
    const totalPage = Math.ceil(totalRecord / limit)
    const result = {
        page,
        limit,
        totalPage,
        totalRecord,
        data
    }
    res.json({
        success: true,
        code: 200,
        message: "Product pagination successfully",
        result
    })

}


