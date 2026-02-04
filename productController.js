const Product = require("../models/Product");

// GET /api/products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Error al obtener productos" });
  }
};

// POST /api/products
exports.createProduct = async (req, res) => {
  try {
    const { name, category, price, imageUrl, description } = req.body;

    if (!name || !category || price === undefined) {
      return res.status(400).json({ message: "Faltan campos obligatorios" });
    }

    const created = await Product.create({
      name,
      category,
      price,
      imageUrl: imageUrl || "",
      description: description || ""
    });

    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ message: "Error al crear producto" });
  }
};

// PUT /api/products/:id
exports.updateProduct = async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    if (!updated) return res.status(404).json({ message: "No encontrado" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Error al actualizar" });
  }
};

// DELETE /api/products/:id
exports.deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "No encontrado" });
    res.json({ message: "✅ Eliminado" });
  } catch (err) {
    res.status(400).json({ message: "Error al eliminar" });
  }
};
