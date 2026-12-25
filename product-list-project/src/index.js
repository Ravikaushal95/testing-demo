import express from 'express'
import dotenv from 'dotenv'
import dbConnect from '../dbConfig/db.js'
import routers from '../routers/auth.router.js'
import cors from 'cors'
import fileUpload from 'express-fileupload'
dotenv.config()
const app = express()
app.use(express.json())
app.use(cors())
dbConnect()
app.use(fileUpload())
app.use('/img', express.static('uploads'))
app.use(routers)
const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
    console.log(`server is running om ${PORT}`);

})