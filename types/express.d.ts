import "express";

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        role: "buyer" | "seller" | "admin";
      };
    }
  }
}

export {};
