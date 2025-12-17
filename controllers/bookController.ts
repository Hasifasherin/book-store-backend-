import { Request, Response } from "express";
import mongoose from "mongoose";
import Book from "../models/Book";

export const createBook = async (req: Request, res: Response) => {
  const book = await Book.create(req.body);
  res.status(201).json(book);
};

export const getAllBooks = async (_req: Request, res: Response) => {
  const books = await Book.find().populate("reviews.user", "name");
  res.json(books);
};

export const getBookById = async (req: Request, res: Response) => {
  const book = await Book.findById(req.params.id).populate(
    "reviews.user",
    "name"
  );

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  res.json(book);
};

export const addBookReview = async (req: Request, res: Response) => {
  const book = await Book.findById(req.params.id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  book.reviews.push({
    user: new mongoose.Types.ObjectId(req.user!.id), 
    rating: req.body.rating,
    comment: req.body.comment
  });

  await book.save();

  res.status(201).json({ message: "Review added" });
};
