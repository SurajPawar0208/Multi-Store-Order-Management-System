const express = require("express");

const router = express.Router();

const {
  ordersPerDay,
  revenuePerStore,
  topItems
} = require("../controllers/analytics.controller");

router.get(
  "/orders-per-day",
  ordersPerDay
);

router.get(
  "/revenue-per-store",
  revenuePerStore
);

router.get(
  "/top-items",
  topItems
);

module.exports = router;