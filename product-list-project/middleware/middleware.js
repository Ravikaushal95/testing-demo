import jwt from 'jsonwebtoken'
const productMiddleware = async (req, res, next) => {
    const token = req?.headers?.authorization?.split(' ')[1]
    try {
           const decode = await jwt.verify(token, `${process.env.JWT_SECRET_CODE}`)
           req.user = decode;
           next()
       } catch (err) {
           res.json({
               success: false,
               code: 400,
               message: 'invalid token is expire',
               result: []
           })
       }

    // next()
    //console.log(token,'token mil rha h ....')



}

export default productMiddleware