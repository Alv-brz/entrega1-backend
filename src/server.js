import express from "express";
import { engine } from "express-handlebars";
import { Server } from "socket.io";
import http from "http";
import mongoose from "mongoose";
import dotenv from "dotenv";

import viewsRouter from "./routes/views.router.js";
import productsRouter from "./routes/products.router.js";
import cartsRouter from "./routes/carts.router.js";

import ProductManager from "./managers/ProductManager.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log("🟢 MongoDB conectado");
    return true;
  } catch (error) {
    console.log("🔴 Error Mongo:", error.message);
    console.log("Iniciando en modo local (JSON)");
    return false;
  }
};

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("./src/public"));

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", "./src/views");

app.use("/", viewsRouter);
app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);

const server = http.createServer(app);
const io = new Server(server);

const productManager = new ProductManager("./src/data/products.json");

io.on("connection", async (socket) => {
  console.log("🟢 Cliente conectado");

  try {
    const products = await productManager.getProducts();
    socket.emit("products", products);
  } catch (error) {
    console.log("🔴 Error al obtener productos:", error.message);
  }

  socket.on("addProduct", async (product) => {
    try {
      await productManager.addProduct(product);
      const updatedProducts = await productManager.getProducts();
      io.emit("products", updatedProducts);
    } catch (error) {
      console.log("🔴 Error al agregar producto:", error.message);
    }
  });

  socket.on("deleteProduct", async (id) => {
    try {
      await productManager.deleteProduct(id);
      const updatedProducts = await productManager.getProducts();
      io.emit("products", updatedProducts);
    } catch (error) {
      console.log("🔴 Error al eliminar producto:", error.message);
    }
  });

  socket.on("disconnect", () => {
    console.log("⚪ Cliente desconectado");
  });
});

const startServer = async () => {
  await connectDB();

  server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
};

startServer();