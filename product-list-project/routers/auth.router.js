import express from 'express'
import { registerController, loginController } from '../controllers/product.auth.controller.js'
import { addProductController, getProductcontroller, delProductController, editProductController } from '../controllers/product.controller.js'
import {getPaginationController} from '../controllers/paginationController.js'
import productMiddleware from '../middleware/middleware.js'
const routers = express.Router()


routers.post('/register', registerController)
routers.post('/login', loginController)

routers.post('/add-product', productMiddleware, addProductController)
routers.get('/get-product', productMiddleware, getProductcontroller)
routers.delete('/del-product/:_id',productMiddleware, delProductController)
routers.put('/edit-product/:_id',productMiddleware, editProductController)
routers.get('/get-pagination',productMiddleware, getPaginationController)
export default routers;

