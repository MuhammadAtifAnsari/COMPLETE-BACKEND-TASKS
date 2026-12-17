import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    image: { type:String, require: true },
    caption: { type:String, require: true },
});

const postModel = mongoose.model('post', postSchema);

export default postModel;