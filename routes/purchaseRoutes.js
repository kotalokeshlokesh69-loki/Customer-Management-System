
const express = require("express");
const router = express.Router();

const Purchase = require("../models/purchase");
const Customer = require("../models/customer");
const authMiddleware = require("../middleware/authMiddleware");


router.use(authMiddleware);



router.post("/", async (req, res) => {
  try {
    const { customer, productName, amount, quantity, purchaseDate } = req.body;

    // Check whether the customer belongs to the logged-in user
    const existingCustomer = await Customer.findOne({
      _id: customer,
      createdBy: req.user.id
    });

    if (!existingCustomer) {
      return res.status(404).json({
        message: "Customer not found"
      });
    }

    const purchase = await Purchase.create({
      customer,
      productName,
      amount,
      quantity,
      purchaseDate,
      createdBy: req.user.id
    });

    res.status(201).json({
      message: "Purchase added successfully",
      purchase
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});



router.get("/customer/:customerId", async (req, res) => {
  try {
    
    const customer = await Customer.findOne({
      _id: req.params.customerId,
      createdBy: req.user.id
    });

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found"
      });
    }

    const purchases = await Purchase.find({
      customer: req.params.customerId,
      createdBy: req.user.id
    }).populate("customer", "name email");

    res.status(200).json({
      purchases
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});



router.put("/:id", async (req, res) => {
  try {
    const purchase = await Purchase.findOneAndUpdate(
      {
        _id: req.params.id,
        createdBy: req.user.id
      },
      {
        productName: req.body.productName,
        amount: req.body.amount,
        quantity: req.body.quantity,
        purchaseDate: req.body.purchaseDate
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!purchase) {
      return res.status(404).json({
        message: "Purchase not found"
      });
    }

    res.status(200).json({
      message: "Purchase updated successfully",
      purchase
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});


router.delete("/:id", async (req, res) => {
  try {
    const purchase = await Purchase.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user.id
    });

    if (!purchase) {
      return res.status(404).json({
        message: "Purchase not found"
      });
    }

    res.status(200).json({
      message: "Purchase deleted successfully"
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});


module.exports = router;
