const express = require("express");
const app = express();
app.use(express.json());

// Dummy menu (simulate DB)
const menu = [
  { name: "Pizza", price: 200 },
  { name: "Burger", price: 120 },
  { name: "Pasta", price: 180 }
];

// API: get menu
app.get("/menu", (req, res) => {
  res.json(menu);
});

// API: place order
app.post("/order", (req, res) => {
  console.log("Order received:", req.body);
  res.json({ message: "Order placed successfully!" });
});

app.listen(3000, () => console.log("Server running on port 3000"));