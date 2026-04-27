import {
  createProduct,
  deleteProduct,
  getProductById,
  getProducts,
} from "./services/fakeapi.service.js";

const [rawMethod, rawResource = "", ...productData] = process.argv.slice(2);
const method = rawMethod?.toUpperCase();
const [resource, productId] = rawResource.toLowerCase().split("/");

// Muestra en consola el resultado de cualquier operacion del CRUD.
function printResult(data) {
  console.log(JSON.stringify(data, null, 2));
}

// Arma el objeto producto con los datos recibidos por consola.
// Ejemplo: POST products T-Shirt-Rex 300 remeras
function buildProduct(data) {
  const [title, rawPrice, ...categoryParts] = data;
  const price = Number(rawPrice);
  const category = categoryParts.join(" ");

  if (!title || !rawPrice || !category || Number.isNaN(price)) {
    throw new Error(
      "Datos incompletos. Ejemplo: npm run start POST products T-Shirt-Rex 300 remeras"
    );
  }

  return {
    title,
    price,
    category,
  };
}

async function main() {
  if (resource !== "products") {
    throw new Error("Recurso no reconocido. Usa products o products/<productId>");
  }

  if (method === "GET" && !productId) {
    printResult(await getProducts());
    return;
  }

  if (method === "GET" && productId) {
    printResult(await getProductById(productId));
    return;
  }

  if (method === "POST" && !productId) {
    const product = buildProduct(productData);
    printResult(await createProduct(product));
    return;
  }

  if (method === "DELETE" && productId) {
    printResult(await deleteProduct(productId));
    return;
  }

  console.log("Comando no reconocido. Ejemplo: npm run start GET products/15");
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
