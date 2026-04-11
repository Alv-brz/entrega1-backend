import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";

const router = Router();
const productManager = new ProductManager("./src/data/products.json");

// GET con filtros PRO
router.get("/", async (req, res) => {
  try {
    let { limit = 10, page = 1, sort, query } = req.query;

    limit = Number(limit);
    page = Number(page);

    let products = await productManager.getProducts();

    // 🔍 FILTRO (category o status)
    if (query) {
      if (query === "true" || query === "false") {
        products = products.filter(p => p.status === (query === "true"));
      } else {
        products = products.filter(p => p.category === query);
      }
    }

    // 🔽 ORDENAMIENTO
    if (sort === "asc") {
      products.sort((a, b) => a.price - b.price);
    } else if (sort === "desc") {
      products.sort((a, b) => b.price - a.price);
    }

    // 📄 PAGINACIÓN
    const totalProducts = products.length;
    const totalPages = Math.ceil(totalProducts / limit);

    const start = (page - 1) * limit;
    const end = start + limit;

    const payload = products.slice(start, end);

    res.json({
      status: "success",
      payload,
      totalPages,
      prevPage: page > 1 ? page - 1 : null,
      nextPage: page < totalPages ? page + 1 : null,
      page,
      hasPrevPage: page > 1,
      hasNextPage: page < totalPages,
      prevLink: page > 1 ? `http://localhost:8080/api/products?page=${page - 1}` : null,
      nextLink: page < totalPages ? `http://localhost:8080/api/products?page=${page + 1}` : null
    });

  } catch (error) {
    res.status(500).json({
      status: "error",
      error: error.message
    });
  }
});

export default router;