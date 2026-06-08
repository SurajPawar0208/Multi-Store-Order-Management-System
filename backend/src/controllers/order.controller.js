const Order = require("../models/Order");

const {
  createOrderSchema,
    updateStatusSchema
} = require("../validations/order.validation");

const {
  getIO,
} = require("../socket/socket");

 //========= CREATE ORDER ================
const createOrder = async (req, res) => {
  try {
    const validatedData =
      createOrderSchema.parse(req.body);

    const order =
      await Order.create(validatedData);

      getIO().emit(
  "new-order",
  order
);
    res.status(201).json({
      success: true,
      data: order
    });

  } catch (error) {

    res.status(400).json({
      success: false,
      message: error.message
    });

  }
};
 //========= GET ORDERS ================
const getOrders = async (req, res) => {
  try {

    const page =
      Number(req.query.page) || 1;

    const limit =
      Number(req.query.limit) || 10;

    const skip =
      (page - 1) * limit;

    const filter = {}; 

    const storeIdFromCamel = req.query.storeId;
    const storeIdFromSnake = req.query.store_id;
    const storeId = storeIdFromCamel ?? storeIdFromSnake;

    if (storeId !== undefined) {
      filter.storeId = Number(storeId);
    }


    const orders =
      await Order.find(filter)
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 });

    const total =
      await Order.countDocuments(filter);

    res.status(200).json({
      success: true,
      page,
      limit,
      total,
      data: orders
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

// =========== Update Order Status==================

const updateOrderStatus = async (req, res) => {
  try {

    const { id } = req.params;

    const validatedData =
      updateStatusSchema.parse(req.body);

    const updatedOrder =
      await Order.findByIdAndUpdate(  
        id,
        {
          status: validatedData.status
        },
        {
          new: true                
        }
      );

      getIO().emit(
  "order-status-updated",       
  updatedOrder
);

    if (!updatedOrder) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    res.status(200).json({
      success: true,
      data: updatedOrder
    });

  } catch (error) {

    res.status(400).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {
  createOrder,
  getOrders,
  updateOrderStatus
};