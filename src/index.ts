import express from "express";
import cors from "cors";
import axios from "axios";
import crypto from "crypto";

const app = express();
const port = 3000;

// Tipo Book
type Book = {
  _id: string;
  title: string;
  author: string;
  pages: number;
  createdAt: string;
  updatedAt: string;
};

// "Base de datos" simulada
let books: Book[] = [
  {
    _id: crypto.randomUUID(),
    title: "Trafalgar",
    author: "Benito Pérez Galdós",
    pages: 863,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: crypto.randomUUID(),
    title: "Niebla",
    author: "Carlos Ruiz Zafón",
    pages: 328,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

app.use(cors());
app.use(express.json());

// GET /api/books
app.get("/api/books", (req, res) => {
  res.status(200).json(books);
});

// GET /api/books/:id
app.get("/api/books/:id", (req, res) => {
  const book = books.find((b) => b._id === req.params.id);

  if (book) {
    res.status(200).json(book);
  } else {
    res.status(404).json({ mensaje: "No se encontró el libro solicitado" });
  }
});

// POST /api/books
app.post("/api/books", (req, res) => {
  try {
    const { title, author, pages } = req.body;

    // Validaciones individuales en español
    if (title === undefined) {
      return res.status(400).json({ mensaje: "El campo 'title' es obligatorio" });
    }
    if (typeof title !== "string") {
      return res.status(400).json({ mensaje: "El campo 'title' debe ser una cadena de texto" });
    }

    if (author === undefined) {
      return res.status(400).json({ mensaje: "El campo 'author' es obligatorio" });
    }
    if (typeof author !== "string") {
      return res.status(400).json({ mensaje: "El campo 'author' debe ser una cadena de texto" });
    }

    if (pages === undefined) {
      return res.status(400).json({ mensaje: "El campo 'pages' es obligatorio" });
    }
    if (typeof pages !== "number") {
      return res.status(400).json({ mensaje: "El campo 'pages' debe ser un número" });
    }

    const now = new Date().toISOString();
    const newBook: Book = {
      _id: crypto.randomUUID(),
      title,
      author,
      pages,
      createdAt: now,
      updatedAt: now,
    };

    books.push(newBook);
    res.status(201).json(newBook);
  } catch (err) {
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
});

// PUT /api/books/:id
app.put("/api/books/:id", (req, res) => {

    const book = books.find((b) => b._id === req.params.id);

    if (!book) {
      return res.status(404).json({ mensaje: "No se encontró el libro a actualizar" });
    }

    const { title, author, pages } = req.body;

    if (
      (title && typeof title !== "string") ||
      (author && typeof author !== "string") ||
      (pages && typeof pages !== "number")
    ) {
      return res.status(400).json({ mensaje: "Tipos de datos no válidos en la actualización" });
    }

    if (title) book.title = title;
    if (author) book.author = author;
    if (pages) book.pages = pages;
    book.updatedAt = new Date().toISOString();

    res.status(200).json(book);
});

// DELETE /api/books/:id
app.delete("/api/books/:id", (req, res) => {
    const id = req.params.id;

    // Validación individual del parámetro
    if (!id) {
      return res.status(400).json({ mensaje: "El parámetro 'id' es obligatorio" });
    }

    const exists = books.find((b) => b._id === id);
    if (!exists) {
      return res.status(404).json({ mensaje: "No existe un libro con est ID, lo siento" });
    }

    books = books.filter((b) => b._id !== id);
    res.status(200).json({ mensaje: "Deleted successfully" });
});

// Servidor
app.listen(port, () => {
  console.log("Ustes está conectado al puerto: " + port);
});