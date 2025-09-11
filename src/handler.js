import { json } from "express";
import { books, products } from "./data.js";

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

  if (!name || !name.trim) {
    return res.status(400).json({
      status: "fail",
      message: "nama buku tidak boleh kosong",
    });
  }

  const id = Date.now();

  const newBook = { id, name, author };
  books.push({ id, name, author });

  res.status(201).json({
    status: "success",
    message: "buku berhasi dibuat",
    data: books,
  });
};

// Dapatkan buku berdasarkan ID
export const getBookByIdHandler = (req, res) => {
  const { bookId } = req.params;
  const numericBookId = Number(bookId);

  const book = books.find((b) => b.id === numericBookId);

  if (!book) {
    return res.status(404).json({
      status: "fail",
      message: "Buku tidak ditemukan",
    });
  }

  res.status(200).json({
    status: "success",
    data: book,
  });
};

// mengubah data buku berdasarkan ID
export const updateBookByIdHandler = (req, res) => {
  const { bookId } = req.params;
  const numericBookId = Number(bookId);

  const { name, author } = req.body;

  const book = books.find((b) => b.id === numericBookId);

  if (!book) {
    return res.status(404).json({
      status: "fail",
      message: "buku tidak ditemukan",
    });
  }

  book.name = name;
  book.author = author;

  res.status(200).json({
    status: "success",
    message: "buku berhasil diubah",
    data: book,
  });
};

// menghapus buku berdasarkan ID
export const deleteBookByIdHandler = (req, res) => {
  const { bookId } = req.params;
  const numericBookId = Number(bookId);

  const book = books.find((b) => b.id === numericBookId);

  if (!book) {
    return res.status(404).json({
      status: "fail",
      message: "buku tidak ditemukan",
    });
  }

  const index = books.indexOf(book);
  books.splice(index, 1);

  res.status(200).json({
    status: "success",
    message: "buku berhasil dihapus",
  });
};

export const getAllProductsHandler = (req, res) => {
  res.status(200).json({
    status: "success",
    data: { products },
  });
};

export const addProductsHandler = (req, res) => {
  const { name, description, price } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({
      status: "fail",
      message: "nama produk tidak boleh kosong",
    });
  }

  if (!description || !description.trim()) {
    return res.status(400).json({
      status: "fail",
      message: "deskripsi produk tidak boleh kosong",
    });
  }

  if (price === undefined || price === null || isNaN(price)) {
    return res.status(400).json({
      status: "fail",
      message: "harga produk harus berupa angka",
    });
  }

  if (Number(price) <= 0) {
    return res.status(400).json({
      status: "fail",
      message: "harga produk harus lebih besar dari 0",
    });
  }

  const id = Date.now();
  const newProduct = {
    id,
    name: name.trim(),
    description: description.trim(),
    price: Number(price),
  };

  products.push(newProduct);

  return res.status(201).json({
    status: "success",
    message: "produk berhasil dibuat",
    data: newProduct,
  });
};

// Dapatkan buku berdasarkan ID
export const getProductByIdHandler = (req, res) => {
  const { productId } = req.params;
  const numericProductId = Number(productId);

  const product = products.find((b) => b.id === numericProductId);

  if (!product) {
    return res.status(404).json({
      status: "fail",
      message: "produk tidak ditemukan",
    });
  }

  res.status(200).json({
    status: "success",
    data: product,
  });
};

// mengubah data buku berdasarkan ID
export const updateProductByIdHandler = (req, res) => {
  const { productId } = req.params;
  const numericProductId = Number(productId);

  const { name, description, price } = req.body;

  const product = products.find((b) => b.id === numericProductId);

  if (!product) {
    return res.status(404).json({
      status: "fail",
      message: "produk tidak ditemukan",
    });
  }

  product.name = name;
  product.description = description;
  product.price = price;

  res.status(200).json({
    status: "success",
    message: "produk berhasil diubah",
    data: product,
  });
};

// menghapus buku berdasarkan ID
export const deleteProductByIdHandler = (req, res) => {
  const { productId } = req.params;
  const numericProductId = Number(productId);

  const product = products.find((b) => b.id === numericProductId);

  if (!product) {
    return res.status(404).json({
      status: "fail",
      message: "produk tidak ditemukan",
    });
  }

  const index = products.indexOf(product);
  products.splice(index, 1);

  res.status(200).json({
    status: "success",
    message: "produk berhasil dihapus",
  });
};
