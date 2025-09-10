import { json } from "express";
import { books } from "./data.js";

// handler
export const welcomeHandler = (req, res) => {
  res.status(200).json({
    message: "Hello",
  });
};

export const getAllBooksHandler = (req, res) => {
  res.status(200).json({
    status: "success",
    data: { books },
  });
};

export const addBookHandler = (req, res) => {
  const { name, author } = req.body;

  const id = Date.now();

  const newBook = { id, name, author };
  books.push({ id, name, author });

  res.status(201).json({
    status: "success",
    message: "buku berhasi dibuat",
    data: books,
  });
};

// dapatkan buku berdasarkan id
export const getBookByIdHandler = (req, res) => {
  const { bookId } = req.params;
  const numericBookId = Number(bookId);

  const book = books.find((b) => b.id === numericBookId);

  if (!book) {
    res.status(404).json({
      status: "fail",
      message: "buku tidak ditemukan",
    });
  }

  res.status(200).json({
    status: "success",
    data: { bookId: id },
  });
};
