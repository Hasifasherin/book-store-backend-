import mongoose, { Schema } from "mongoose";
const ReviewSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    rating: { type: Number, required: true },
    comment: String
}, { timestamps: true });
const BookSchema = new Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, default: 0 },
    reviews: [ReviewSchema]
}, { timestamps: true });
export default mongoose.model("Book", BookSchema);
//# sourceMappingURL=Book.js.map