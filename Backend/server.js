const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

let pedidos = []; // memoria temporal

// Endpoint para crear pedido
app.post("/pedido", (req, res) => {
  const { carrito, direccion, total } = req.body;

  if (!carrito || carrito.length === 0) {
    return res.status(400).json({ error: "Carrito vacío" });
  }

  const nuevoPedido = {
    id: pedidos.length + 1,
    carrito,
    direccion,
    total,
    estado: "Pedido recibido",
  };

  pedidos.push(nuevoPedido);
  res.json(nuevoPedido);
});

// Endpoint para consultar estado
app.get("/pedido/:id", (req, res) => {
  const pedido = pedidos.find((p) => p.id == req.params.id);
  if (!pedido) return res.status(404).json({ error: "Pedido no encontrado" });
  res.json(pedido);
});

// Simulación de cambio de estado
app.put("/pedido/:id/estado", (req, res) => {
  const pedido = pedidos.find((p) => p.id == req.params.id);
  if (!pedido) return res.status(404).json({ error: "Pedido no encontrado" });

  const estados = [
    "Pedido recibido",
    "Preparando pedido",
    "Repartidor en camino",
    "Pedido entregado",
  ];

  const idx = estados.indexOf(pedido.estado);
  if (idx < estados.length - 1) {
    pedido.estado = estados[idx + 1];
  }

  res.json(pedido);
});

app.listen(4000, () => {
  console.log("Servidor backend corriendo en http://localhost:4000");
});
