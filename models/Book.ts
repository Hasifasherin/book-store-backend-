import mongoose, { Schema, Document } from "mongoose";

interface IReview {
  user: mongoose.Types.ObjectId;
  rating: number;
  comment?: string;
}

export interface IBook extends Document {
  title: string;
  author: string;
  price: number;
  stock: number;
  reviews: IReview[];
}

const ReviewSchema = new Schema<IReview>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    rating: { type: Number, required: true },
    comment: String
  },
  { timestamps: true }
);

const BookSchema = new Schema<IBook>(
  {
    title: { type: String, required: true },
    author: { type: String, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, default: 0 },
    reviews: [ReviewSchema]
  },
  { timestamps: true }
);

export default mongoose.model<IBook>("Book", BookSchema);
