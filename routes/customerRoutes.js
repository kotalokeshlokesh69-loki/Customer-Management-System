

const express = require("express");
const router = express.Router();

const Customer = require("../models/customer");
const authMiddleware = require("../middleware/authMiddleware");
router.use(authMiddleware);


router.post("/", async (req, res) => {
    try {
        const { name, email, phone, address } = req.body;

        const customer = new Customer({
        name,
        email,
        phone,
        address,
        createdBy: req.user.id
        });

        await customer.save();

        res.status(201).json({
            message: "Customer added successfully",
            customer
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


router.get("/", async (req, res) => {
    try {
        const customers = await Customer.find({
            createdBy: req.user.id
        });

        res.status(200).json(customers);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 3. Get customer by ID
router.get("/:id", async (req, res) => {
    try {
        const customer = await Customer.findOne({
            _id: req.params.id,
            createdBy: req.user.id
        });

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json(customer);

    } catch (error) {
        res.status(400).json({
            message: "Invalid customer ID"
        });
    }
});


router.put("/:id", async (req, res) => {
    try {
        const customer = await Customer.findOneAndUpdate(
            {
                _id: req.params.id,
                createdBy: req.user.id
            },
            req.body,
            { new: true, runValidators: true }
        );

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json({
            message: "Customer updated successfully",
            customer
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


router.delete("/:id", async (req, res) => {
    try {
        const customer = await Customer.findOneAndDelete({
            _id: req.params.id,
            createdBy: req.user.id
        });

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json({
            message: "Customer deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid customer ID"
        });
    }
});

module.exports = router;
