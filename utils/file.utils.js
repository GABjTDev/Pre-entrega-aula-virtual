import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PRODUCTS_FILE = path.join(__dirname, "..", "data", "products.json");

// Utilidad temporal: lee los productos desde data/products.json.
export async function readProductsFile() {
  try {
    const products = await fs.readFile(PRODUCTS_FILE, "utf8");
    return JSON.parse(products);
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error(
        "No existe data/products.json. Primero ejecuta: npm run start GET products"
      );
    }

    throw error;
  }
}

export async function saveProductsFile(products) {
  await fs.mkdir(path.dirname(PRODUCTS_FILE), { recursive: true });
  await fs.writeFile(PRODUCTS_FILE, JSON.stringify(products, null, 2));
}
