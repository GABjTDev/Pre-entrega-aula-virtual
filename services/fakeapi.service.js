import { readProductsFile, saveProductsFile } from "../utils/file.utils.js";

const API_URL = "https://fakestoreapi.com";

export async function getProducts() {
  const response = await fetch(`${API_URL}/products`);

  if (!response.ok) {
    throw new Error(`Error en la peticion: ${response.status}`);
  }

  const productsData = await response.json();
  const productsWithoutRating = productsData.map(
    ({ rating, description, image, ...product }) => product
  );

  await saveProductsFile(productsWithoutRating);
  return productsWithoutRating;
}

export async function getProductById(productId) {
  // Esto es solo una simulacion de la consulta a una API. En realidad, el producto se lee del JSON local.
  // const response = await fetch(`${API_URL}/products/${productId}`);

  const products = await readProductsFile();
  const product = products.find(({ id }) => id === Number(productId));

  if (!product) {
    throw new Error(`No se encontro el producto con id ${productId}`);
  }

  return product;
}

export async function createProduct(productData) {
  // Esto es solo una simulacion de la consulta a una API. En realidad, el producto se crea en el JSON local.
  // const response = await fetch(`${API_URL}/products, {
  //   method: "POST",
  //   headers: {
  //     "Content-Type": "application/json",
  //   },
  //   body: {
  //    title: productData.title,
  //    price: productData.price,
  //    category: productData.category
  //  },
  // });`);

  const products = await readProductsFile();
  const ids = products.map(({ id }) => id);
  const nextId = Math.max(...ids, 0) + 1;
  const newProduct = {
    id: nextId,
    ...productData,
  };

  await saveProductsFile([...products, newProduct]);
  return newProduct;
}

export async function deleteProduct(productId) {
  const products = await readProductsFile();
  const product = products.find(({ id }) => id === Number(productId));

  if (!product) {
    throw new Error(`No se encontro el producto con id ${productId}`);
  }

  const updatedProducts = products.filter(({ id }) => id !== Number(productId));
  await saveProductsFile(updatedProducts);
  return product;
}
