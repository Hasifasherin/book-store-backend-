import mongoose, { Schema } from "mongoose";
const OrderSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    items: [
        {
            book: { type: Schema.Types.ObjectId, ref: "Book" },
            quantity: Number
        }
    ],
    totalAmount: Number,
    status: { type: String, default: "pending" }
}, { timestamps: true });
export default mongoose.model("Order", OrderSchema);
//# sourceMappingURL=Order.js.map