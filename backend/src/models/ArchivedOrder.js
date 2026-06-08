const mongoose = require("mongoose");

const archivedOrderSchema =
  new mongoose.Schema(
    {
      storeId: {
        type: Number,
        required: true,
      },

      totalAmount: {
        type: Number,
        required: true,
      },

      status: {
        type: String,
      },

      items: [
        {
          itemId: Number,
          qty: Number,
        },
      ],
    },
    {
      timestamps: true,
      collection: "orders_archive",
    }
  );


module.exports = mongoose.model(
  "ArchivedOrder",
  archivedOrderSchema
);