import mongoose, { Schema, Document } from "mongoose";

export interface IOrder extends Document {
  user: mongoose.Types.ObjectId;
  items: {
    book: mongoose.Types.ObjectId;
    quantity: number;
  }[];
  totalAmount: number;
  status: string;
}

const OrderSchema = new Schema<IOrder>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    items: [
      {
        book: { type: Schema.Types.ObjectId, ref: "Book" },
        quantity: Number
      }
    ],
    totalAmount: Number,
    status: { type: String, default: "pending" }
  },
  { timestamps: true }
);

export default mongoose.model<IOrder>("Order", OrderSchema);
