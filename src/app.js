const express = require("express");
const cors = require("cors");
require("dotenv").config();

const bfhlRoutes = require("./router/bfhl.router");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/", bfhlRoutes);

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
