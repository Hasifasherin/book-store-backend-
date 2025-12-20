import { Request, Response } from "express";
import Slider from "../models/Slider";

// GET all sliders (visible to all)
export const getSliders = async (_req: Request, res: Response) => {
  const sliders = await Slider.find();
  res.json(sliders);
};

// ADMIN: Add a new slider image
export const addSlider = async (req: Request, res: Response) => {
  if (!req.file) return res.status(400).json({ message: "Image required" });

  const newSlider = await Slider.create({
    imageUrl: req.file.path, // multer will store uploaded file path
    title: req.body.title,
    description: req.body.description
  });

  res.status(201).json(newSlider);
};

// ADMIN: Update slider image
export const updateSlider = async (req: Request, res: Response) => {
  const slider = await Slider.findById(req.params.id);
  if (!slider) return res.status(404).json({ message: "Slider not found" });

  if (req.file) slider.imageUrl = req.file.path;
  if (req.body.title) slider.title = req.body.title;
  if (req.body.description) slider.description = req.body.description;

  await slider.save();
  res.json(slider);
};

// ADMIN: Delete slider
export const deleteSlider = async (req: Request, res: Response) => {
  const slider = await Slider.findById(req.params.id);
  if (!slider) return res.status(404).json({ message: "Slider not found" });

  await slider.deleteOne(); 
  res.json({ message: "Slider deleted" });
};
