// import mongoose, {model, Schema, Document, Types} from "mongoose"

// export interface ITag extends Document{
//     name:string,
//     userId:Types.ObjectId,
//     createdAt:Date,
// }

// const TagSchema = new Schema({
//     name: String,
//     userId:{
//         type:mongoose.Types.ObjectId,
//         ref:"User",
//     },
//     createdAt:{
//         type:Date,
//         default:Date.now()
//     }
// }, {timestamps:true})

// const TagModel = model("Tag", TagSchema);
// export default TagModel