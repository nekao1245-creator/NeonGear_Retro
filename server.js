const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./src/config/db");
const productRoutes = require("./src/routes/productRoutes");

const app = express();

// 👉 AQUÍ VA CORS (ESTO ES LO QUE PREGUNTASTE)
app.use(cors({ origin: "*" }));
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("✅ Backend NeonGear OK");
});

// Conectar a MongoDB
connectDB();

// Rutas
app.use("/api/products", productRoutes);

// Puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
