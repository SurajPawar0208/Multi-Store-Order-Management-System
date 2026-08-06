const { z } = require("zod");

const createOrderSchema = z.object({
  storeId: z.number().positive(),

  totalAmount: z.number().positive(),

  items: z.array(
    z.object({
      itemId: z.number().positive(),
      qty: z.number().positive()
    })
  )
});

const updateStatusSchema = z.object({
  status: z.enum([
    "PLACED",
    "PREPARING",
    "COMPLETED",
    "CANCELLED"
  ])
});

module.exports = {
  createOrderSchema,
  updateStatusSchema
};