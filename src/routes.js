import express from "express";
import {
  addBookHandler,
  deleteBookByIdHandler,
  getAllBooksHandler,
  getBookByIdHandler,
  updateBookByIdHandler,
  addProductsHandler,
  deleteProductByIdHandler,
  getAllProductsHandler,
  getProductByIdHandler,
  updateProductByIdHandler,
  welcomeHandler,
} from "./handler.js";

const router = express.Router();

// routing
router.get("/", welcomeHandler);
router.get("/books", getAllBooksHandler);
router.post("/books", addBookHandler);
router.get("/books/:bookId", getBookByIdHandler);
router.put("/books/:bookId", updateBookByIdHandler);
router.delete("/books/:bookId", deleteBookByIdHandler);
router.get("/", welcomeHandler);
router.get("/products", getAllProductsHandler);
router.post("/products", addProductsHandler);
router.get("/products/:productId", getProductByIdHandler);
router.put("/products/:productId", updateProductByIdHandler);
router.delete("/products/:productId", deleteProductByIdHandler);

export default router;


