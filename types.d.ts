import { Request } from "express";

declare module "express-serve-static-core" {
  interface Request {
    file?: Express.Multer.File;   // for single file
    files?: Express.Multer.File[]; // for multiple files
  }
}
