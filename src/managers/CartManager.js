import { promises as fs } from "fs";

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
    const cid = Number(id);
    return carts.find((c) => c.id === cid);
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

    await fs.writeFile(this.path, JSON.stringify(carts, null, 2), "utf-8");

    return newCart;
  }

  async addProductToCart(cid, pid) {
    const carts = await this.getCarts();

    const cartId = Number(cid);
    const productId = Number(pid);

    const cartIndex = carts.findIndex((c) => c.id === cartId);
    if (cartIndex === -1) return null;

    const cart = carts[cartIndex];

    const prodIndex = cart.products.findIndex((p) => p.product === productId);

    if (prodIndex !== -1) {
      cart.products[prodIndex].quantity += 1;
    } else {
      cart.products.push({ product: productId, quantity: 1 });
    }

    carts[cartIndex] = cart;

    await fs.writeFile(this.path, JSON.stringify(carts, null, 2), "utf-8");

    return cart;
  }
}