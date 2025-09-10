import express from "express";
import {
  addBookHandler,
  getAllBooksHandler,
  getBookByIdHandler,
  welcomeHandler,
} from "./handler.js";

const router = express.Router();

// routing
router.get("/", welcomeHandler);
router.get("/books", getAllBooksHandler);
router.post("/books", addBookHandler);
router.get("/books/:bookId", getBookByIdHandler);

export default router;
