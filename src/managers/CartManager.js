import { promises as fs } from "fs";
import ProductManager from "./ProductManager.js";

export default class CartManager {
  constructor(path) {
    this.path = path;
  }

  async getCarts() {
    try {
      const data = await fs.readFile(this.path, "utf-8");
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  async getCartById(id) {
    const carts = await this.getCarts();
    const cart = carts.find((c) => c.id === Number(id));
    if (!cart) return null;

    const pm = new ProductManager("./src/data/products.json");
    const products = await pm.getProducts();

    const populatedProducts = cart.products.map((p) => {
      const productData = products.find(prod => prod.id === p.product);

      return {
        product: productData || { error: "Producto no encontrado" },
        quantity: p.quantity
      };
    });

    return { ...cart, products: populatedProducts };
  }

  async createCart() {
    const carts = await this.getCarts();

    const newId =
      carts.length === 0 ? 1 : Math.max(...carts.map((c) => c.id)) + 1;

    const newCart = {
      id: newId,
      products: []
    };

    carts.push(newCart);

    await fs.writeFile(this.path, JSON.stringify(carts, null, 2));

    return newCart;
  }

  async addProductToCart(cid, pid) {
    const carts = await this.getCarts();

    const cartId = Number(cid);
    const productId = Number(pid);

    const pm = new ProductManager("./src/data/products.json");
    const products = await pm.getProducts();
    const exists = products.find(p => p.id === productId);

    if (!exists) return null;

    const cartIndex = carts.findIndex((c) => c.id === cartId);
    if (cartIndex === -1) return null;

    const cart = carts[cartIndex];

    const prodIndex = cart.products.findIndex(
      (p) => p.product === productId
    );

    if (prodIndex !== -1) {
      cart.products[prodIndex].quantity += 1;
    } else {
      cart.products.push({ product: productId, quantity: 1 });
    }

    carts[cartIndex] = cart;

    await fs.writeFile(this.path, JSON.stringify(carts, null, 2));

    return cart;
  }

  async deleteProductFromCart(cid, pid) {
    const carts = await this.getCarts();

    const cartId = Number(cid);
    const productId = Number(pid);

    const cartIndex = carts.findIndex((c) => c.id === cartId);
    if (cartIndex === -1) return null;

    const cart = carts[cartIndex];

    cart.products = cart.products.filter(
      (p) => p.product !== productId
    );

    carts[cartIndex] = cart;

    await fs.writeFile(this.path, JSON.stringify(carts, null, 2));

    return cart;
  }

  async updateCart(cid, products) {
    const carts = await this.getCarts();

    const cartId = Number(cid);

    const cartIndex = carts.findIndex((c) => c.id === cartId);
    if (cartIndex === -1) return null;

    carts[cartIndex].products = products;

    await fs.writeFile(this.path, JSON.stringify(carts, null, 2));

    return carts[cartIndex];
  }

  async updateProductQuantity(cid, pid, quantity) {
    if (quantity <= 0) return null;

    const carts = await this.getCarts();

    const cartId = Number(cid);
    const productId = Number(pid);

    const cartIndex = carts.findIndex((c) => c.id === cartId);
    if (cartIndex === -1) return null;

    const cart = carts[cartIndex];

    const product = cart.products.find(
      (p) => p.product === productId
    );

    if (!product) return null;

    product.quantity = quantity;

    await fs.writeFile(this.path, JSON.stringify(carts, null, 2));

    return cart;
  }

  async clearCart(cid) {
    const carts = await this.getCarts();

    const cartId = Number(cid);

    const cartIndex = carts.findIndex((c) => c.id === cartId);
    if (cartIndex === -1) return null;

    carts[cartIndex].products = [];

    await fs.writeFile(this.path, JSON.stringify(carts, null, 2));

    return carts[cartIndex];
  }
}