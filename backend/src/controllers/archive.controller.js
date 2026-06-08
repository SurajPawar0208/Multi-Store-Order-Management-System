const Order =
  require("../models/Order");

const ArchivedOrder =
  require("../models/ArchivedOrder");

const archiveOrders =
  async (req, res) => {

    try {

      const thirtyDaysAgo =
        new Date();           

      thirtyDaysAgo.setDate(
        thirtyDaysAgo.getDate() - 30      
      );

      const oldOrders =
        await Order.find({
          createdAt: {                  
            $lt: thirtyDaysAgo,
          },
        });

      if (!oldOrders.length) {
        return res.json({
          success: true,
          message:
            "No old orders found",
        });
      }

      await ArchivedOrder.insertMany(
        oldOrders
      );

      await Order.deleteMany({
        createdAt: {
          $lt: thirtyDaysAgo,
        },
      });

      res.json({
        success: true,
        archived:
          oldOrders.length,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message:
          error.message,
      });

    }
  };

module.exports = {
  archiveOrders,
};
