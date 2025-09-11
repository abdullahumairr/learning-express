import express from "express";
import {
  addBookHandler,
  deleteBookByIdHandler,
  getAllBooksHandler,
  getBookByIdHandler,
  updateBookByIdHandler,
  welcomeHandler,
} from "./handler.js";

const router = express.Router();

// routing
router.get("/", welcomeHandler);
router.get("/books", getAllBooksHandler);
router.post("/books", addBookHandler);
router.get("/books/:bookId", getBookByIdHandler);
router.put("/books/:bookId", updateBookByIdHandler);
router.delete("/books/:bookId", deleteBookByIdHandler)

export default router;
