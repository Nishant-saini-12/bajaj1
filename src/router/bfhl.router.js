const express = require("express");
const router = express.Router();

const {
  healthCheck,
  handleBFHL
} = require("../controller/bfhl.controller");

router.get("/health", healthCheck);
router.post("/bfhl", handleBFHL);

module.exports = router;
