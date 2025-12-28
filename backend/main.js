const express = require("express");
const cors = require("cors");

const app = express();

const LOCAL_PORT = 8000;
const products = [
  {
    id: 1,
    name: "Steel Door A100",
    brand: "LIXIL",
    price: 250,
    currency: "USD",
    category: "door",
    status: "active",
    createdAt: "2025-01-10",
  },
  {
    id: 2,
    name: "Aluminum Window W200",
    brand: "LIXIL",
    price: 180,
    currency: "USD",
    category: "window",
    status: "active",
    createdAt: "2025-01-12",
  },
  {
    id: 3,
    name: "Sliding Door S300",
    brand: "YKK",
    price: 320,
    currency: "USD",
    category: "door",
    status: "inactive",
    createdAt: "2025-01-15",
  },
  {
    id: 4,
    name: "Glass Window G150",
    brand: "YKK",
    price: 210,
    currency: "USD",
    category: "window",
    status: "active",
    createdAt: "2025-01-18",
  },
  {
    id: 5,
    name: "Fireproof Door F500",
    brand: "ASSA ABLOY",
    price: 450,
    currency: "USD",
    category: "door",
    status: "active",
    createdAt: "2025-01-20",
  },
  {
    id: 6,
    name: "Interior Door I120",
    brand: "LIXIL",
    price: 160,
    currency: "USD",
    category: "door",
    status: "active",
    createdAt: "2025-01-22",
  },
  {
    id: 7,
    name: "Balcony Sliding Window B220",
    brand: "YKK",
    price: 275,
    currency: "USD",
    category: "window",
    status: "inactive",
    createdAt: "2025-01-25",
  },
  {
    id: 8,
    name: "Security Steel Door S800",
    brand: "ASSA ABLOY",
    price: 520,
    currency: "USD",
    category: "door",
    status: "active",
    createdAt: "2025-01-27",
  },
  {
    id: 9,
    name: "Panorama Glass Window P300",
    brand: "LIXIL",
    price: 390,
    currency: "USD",
    category: "window",
    status: "active",
    createdAt: "2025-02-01",
  },
  {
    id: 10,
    name: "Automatic Sliding Door A900",
    brand: "ASSA ABLOY",
    price: 680,
    currency: "USD",
    category: "door",
    status: "active",
    createdAt: "2025-02-03",
  },
  {
    id: 11,
    name: "Compact Window C110",
    brand: "YKK",
    price: 140,
    currency: "USD",
    category: "window",
    status: "active",
    createdAt: "2025-02-05",
  },
  {
    id: 12,
    name: "Wooden Interior Door W330",
    brand: "LIXIL",
    price: 230,
    currency: "USD",
    category: "door",
    status: "inactive",
    createdAt: "2025-02-07",
  },
  {
    id: 13,
    name: "Noise Reduction Window N400",
    brand: "YKK",
    price: 310,
    currency: "USD",
    category: "window",
    status: "active",
    createdAt: "2025-02-10",
  },
  {
    id: 14,
    name: "Luxury Entrance Door L700",
    brand: "ASSA ABLOY",
    price: 750,
    currency: "USD",
    category: "door",
    status: "active",
    createdAt: "2025-02-12",
  },
  {
    id: 15,
    name: "Energy Saving Window E250",
    brand: "LIXIL",
    price: 260,
    currency: "USD",
    category: "window",
    status: "active",
    createdAt: "2025-02-15",
  },
  {
    id: 16,
    name: "Warehouse Steel Door W900",
    brand: "ASSA ABLOY",
    price: 610,
    currency: "USD",
    category: "door",
    status: "inactive",
    createdAt: "2025-02-18",
  },
  {
    id: 17,
    name: "Minimal Frame Window M180",
    brand: "YKK",
    price: 195,
    currency: "USD",
    category: "window",
    status: "active",
    createdAt: "2025-02-20",
  },
  {
    id: 18,
    name: "Classic Wooden Door C410",
    brand: "LIXIL",
    price: 280,
    currency: "USD",
    category: "door",
    status: "active",
    createdAt: "2025-02-22",
  },
  {
    id: 19,
    name: "Smart Lock Door S1000",
    brand: "ASSA ABLOY",
    price: 820,
    currency: "USD",
    category: "door",
    status: "active",
    createdAt: "2025-02-25",
  },
  {
    id: 20,
    name: "Wide View Window W360",
    brand: "YKK",
    price: 340,
    currency: "USD",
    category: "window",
    status: "active",
    createdAt: "2025-02-28",
  },
];

const allowedOrigins = ["http://localhost:3000"];

app.use(
  cors({
    origin(origin, callback) {
      // allow non-browser tools (Postman, curl)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);
// middleware parse JSON
app.use(express.json());

// * GET /api/v1/products?page=1&limit=2
app.get("/api/v1/products", (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 10);

  const start = (page - 1) * limit;
  const end = start + limit;

  res.status(200).json({
    data: products.slice(start, end),
    meta: {
      page,
      limit,
      total: products.length,
    },
  });
});

// * GET /api/v1/products/1
app.get("/api/v1/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(200).json({ data: product });
});

app.listen(LOCAL_PORT, () => {
  console.log(
    `\n\x1b[32m✔ Backend started successfully\x1b[0m
    \x1b[36m➜ API:\x1b[0m http://localhost:${LOCAL_PORT}/api/v1/products?page=1&limit=2`
  );
});
