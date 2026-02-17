import { promises as fs } from "fs";

export default class ProductManager {
  constructor(path) {
    this.path = path;
  }

  async getProducts() {
    try {
      const data = await fs.readFile(this.path, "utf-8");
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  async getProductById(id) {
    const products = await this.getProducts();
    const pid = Number(id);
    return products.find((p) => p.id === pid);
  }

  async addProduct(product) {
    const products = await this.getProducts();

    const newId =
      products.length === 0 ? 1 : Math.max(...products.map((p) => p.id)) + 1;

    const newProduct = {
      id: newId,
      ...product,
    };

    products.push(newProduct);
    await fs.writeFile(this.path, JSON.stringify(products, null, 2), "utf-8");

    return newProduct;
  }

  async updateProduct(id, updatedFields) {
    const products = await this.getProducts();
    const pid = Number(id);

    const index = products.findIndex((p) => p.id === pid);
    if (index === -1) return null;

    // No permitir actualizar el id
    const { id: _ignore, ...rest } = updatedFields ?? {};

    products[index] = {
      ...products[index],
      ...rest,
      id: pid,
    };

    await fs.writeFile(this.path, JSON.stringify(products, null, 2), "utf-8");
    return products[index];
  }

  async deleteProduct(id) {
    const products = await this.getProducts();
    const pid = Number(id);

    const filtered = products.filter((p) => p.id !== pid);
    if (filtered.length === products.length) return false;

    await fs.writeFile(this.path, JSON.stringify(filtered, null, 2), "utf-8");
    return true;
  }
}