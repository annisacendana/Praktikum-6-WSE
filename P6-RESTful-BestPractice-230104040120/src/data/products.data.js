let products = [
  { id: 1, name: "T-shirt", price: 120000, stock: 10, description: "Kaos katun" },
  { id: 2, name: "Mug", price: 45000, stock: 25, description: "Mug keramik" }
];

function getAll() { return products; }
function getById(id) { return products.find(p => p.id === id); }
function create(product) {
  product.id = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
  products.push(product);
  return product;
}
function update(id, newData) {
  const i = products.findIndex(p => p.id === id);
  if (i === -1) return null;
  products[i] = { ...products[i], ...newData, id };
  return products[i];
}
function remove(id) {
  const i = products.findIndex(p => p.id === id);
  if (i === -1) return null;
  const deleted = products[i];
  products.splice(i, 1);
  return deleted;
}

module.exports = { getAll, getById, create, update, remove };
