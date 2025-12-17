import { Request, Response } from "express";
import User from "../models/User";
import Book from "../models/Book";
import Order from "../models/Order";

export const getDashboardStats = async (_req: Request, res: Response) => {
  const users = await User.countDocuments();
  const books = await Book.countDocuments();
  const orders = await Order.find();

  const revenue = orders.reduce(
    (sum, order) => sum + order.totalAmount,
    0
  );

  res.json({
    users,
    books,
    orders: orders.length,
    revenue
  });
};

export const getAllUsers = async (_req: Request, res: Response) => {
  const users = await User.find().select("-password");
  res.json(users);
};

export const getAllOrders = async (_req: Request, res: Response) => {
  const orders = await Order.find()
    .populate("user", "name email")
    .populate("items.book", "title");
  res.json(orders);
};
