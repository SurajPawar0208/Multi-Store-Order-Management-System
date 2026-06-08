const Order = require("../models/Order");

// ============== ORDERS PER DAY ================
const ordersPerDay = async (req, res) => {
  try {

    const data =
      await Order.aggregate([
        {
          $group: {      
            _id: {
              $dateToString: {
                format: "%Y-%m-%d",
                date: "$createdAt"
              }
            },

            totalOrders: {
              $sum: 1          
            }
          }
        },

        {
          $sort: {
            _id: 1
          }
        }
      ]);

    res.status(200).json({
      success: true,
      data
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

// ============== REVENUE PER STORE ================

const revenuePerStore = async (req, res) => {
  try {

    const data =
      await Order.aggregate([
        {
          $group: {
            _id: "$storeId",

            totalRevenue: {
              $sum: "$totalAmount"      
            }
          }
        },

        {
          $sort: {
            totalRevenue: -1
          }
        }
      ]);

    res.status(200).json({
      success: true,
      data
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

//============ Top 5 Items ===========

const topItems = async (req, res) => {
  try {

    const data = await Order.aggregate([

      {
        $unwind: "$items"        
      },

      {
        $group: {                
          _id: "$items.itemId",

          totalSold: {
            $sum: "$items.qty"
          }
        }
      },

      {
        $sort: {
          totalSold: -1
        }
      },

      {
        $limit: 5
      }

    ]);

    res.status(200).json({
      success: true,
      data
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  ordersPerDay,
  revenuePerStore,
  topItems
};