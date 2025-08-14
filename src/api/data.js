// api/data.js
export async function fetchProducts() {
  const res = await fetch("https://dummyjson.com/products?limit=50");
  if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
  const data = await res.json(); // { products: [...] }

  // Project only the fields your UI needs
  return data.products.map((p) => ({
    id: p.id,
    title: p.title,
    price: p.price,
    rating: p.rating,
    brand: p.brand,
    thumbnail: p.thumbnail, // DummyJSON provides this
    description: p.description, // for the modal
    images: p.images || [], // fallback for modal image if needed
  }));
}
