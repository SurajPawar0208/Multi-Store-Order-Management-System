const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    storeId: {
      type: Number,
      required: true,
      min: 1,
      index: true,
    },


    totalAmount: {
      type: Number,
      required: true
    },

    status: {
      type: String,
      default: "PLACED"
    },

    items: [
      {
        itemId: {
          type: Number,
          required: true
        },

        qty: {
          type: Number,
          required: true
        }
      }
    ]
  },
  {
    timestamps: true,
    autoIndex: true,
  }
);


module.exports = mongoose.model("Order", orderSchema);

