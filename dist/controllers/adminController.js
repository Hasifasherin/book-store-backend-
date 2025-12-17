import User from "../models/User.js";
import Book from "../models/Book.js";
import Order from "../models/Order.js";
export const getDashboardStats = async (_req, res) => {
    const users = await User.countDocuments();
    const books = await Book.countDocuments();
    const orders = await Order.find();
    const revenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
    res.json({
        users,
        books,
        orders: orders.length,
        revenue
    });
};
export const getAllUsers = async (_req, res) => {
    const users = await User.find().select("-password");
    res.json(users);
};
export const getAllOrders = async (_req, res) => {
    const orders = await Order.find()
        .populate("user", "name email")
        .populate("items.book", "title");
    res.json(orders);
};
//# sourceMappingURL=adminController.js.map