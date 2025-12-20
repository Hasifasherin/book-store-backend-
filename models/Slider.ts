import mongoose, { Schema, Document } from "mongoose";

export interface ISlider extends Document {
  imageUrl: string;
  title?: string;
  description?: string;
  createdAt: Date;
}

const SliderSchema = new Schema<ISlider>({
  imageUrl: { type: String, required: true },
  title: { type: String },
  description: { type: String }
}, { timestamps: true });

export default mongoose.model<ISlider>("Slider", SliderSchema);
