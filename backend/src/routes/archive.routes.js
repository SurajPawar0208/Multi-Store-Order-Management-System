const express = require("express");

const router =
  express.Router();

const {
  archiveOrders,
} = require(
  "../controllers/archive.controller"
);

router.post(
  "/archive-old-orders",
  archiveOrders
);

// Return archived orders
router.get(
  "/",
  async (req, res) => {
    try {
      const ArchivedOrder = require("../models/ArchivedOrder");
      const orders = await ArchivedOrder.find({}).sort({ createdAt: -1 });
      res.status(200).json({
        success: true,
        data: orders,
        count: orders.length,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);


module.exports = router;