import { Router } from "express";
import CartManager from "../managers/CartManager.js";

const router = Router();
const cartManager = new CartManager("./src/data/carts.json");

router.post("/", async (req, res) => {
  try {
    const cart = await cartManager.createCart();

    res.json({
      status: "success",
      payload: cart
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      error: error.message
    });
  }
});

router.get("/:cid", async (req, res) => {
  try {
    const cart = await cartManager.getCartById(req.params.cid);

    if (!cart) {
      return res.status(404).json({
        status: "error",
        error: "Carrito no encontrado"
      });
    }

    res.json({
      status: "success",
      payload: cart
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      error: error.message
    });
  }
});

router.post("/:cid/products/:pid", async (req, res) => {
  try {
    const { cid, pid } = req.params;

    const cart = await cartManager.addProductToCart(cid, pid);

    if (!cart) {
      return res.status(404).json({
        status: "error",
        error: "Carrito o producto no encontrado"
      });
    }

    res.json({
      status: "success",
      payload: cart
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      error: error.message
    });
  }
});

router.delete("/:cid/products/:pid", async (req, res) => {
  try {
    const { cid, pid } = req.params;

    const cart = await cartManager.deleteProductFromCart(cid, pid);

    if (!cart) {
      return res.status(404).json({
        status: "error",
        error: "Carrito no encontrado"
      });
    }

    res.json({
      status: "success",
      payload: cart
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      error: error.message
    });
  }
});

router.delete("/:cid", async (req, res) => {
  try {
    const cart = await cartManager.clearCart(req.params.cid);

    if (!cart) {
      return res.status(404).json({
        status: "error",
        error: "Carrito no encontrado"
      });
    }

    res.json({
      status: "success",
      payload: cart
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      error: error.message
    });
  }
});

router.put("/:cid", async (req, res) => {
  try {
    const { products } = req.body;

    const cart = await cartManager.updateCart(req.params.cid, products);

    if (!cart) {
      return res.status(404).json({
        status: "error",
        error: "Carrito no encontrado"
      });
    }

    res.json({
      status: "success",
      payload: cart
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      error: error.message
    });
  }
});

router.put("/:cid/products/:pid", async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const { quantity } = req.body;

    const cart = await cartManager.updateProductQuantity(
      cid,
      pid,
      quantity
    );

    if (!cart) {
      return res.status(404).json({
        status: "error",
        error: "Carrito o producto no encontrado"
      });
    }

    res.json({
      status: "success",
      payload: cart
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      error: error.message
    });
  }
});

export default router;