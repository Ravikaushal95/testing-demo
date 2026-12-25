import mongoose from "mongoose";

const dbConnect = async ()=>{
 const connect = await  mongoose.connect(process.env.MONGODB_URL)
  if(connect){
console.log(`DB connect successfully....`);
  }
}

export default dbConnect;