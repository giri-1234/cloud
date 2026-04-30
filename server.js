const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Dummy menu
const menu = [
  { name: "Pizza", price: 200 },
  { name: "Burger", price: 120 },
  { name: "Pasta", price: 180 }
];

// Get menu
app.get("/menu", (req, res) => {
  res.json(menu);
});

// Place order
app.post("/order", (req, res) => {
  console.log("Order received:", req.body);
  res.json({ message: "Order placed successfully!" });
});

// Port fix for Render
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});