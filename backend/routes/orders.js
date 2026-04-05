let express = require('express');
let router = express.Router();
let orderSchema = require('../schemas/orders');

router.get('/', async (req, res) => {
    try {
        let result = await orderSchema.find({ isDeleted: false })
            .populate('user', 'username email')
            .populate('items.product', 'title price');
        res.send(result);
    } catch (error) {
        res.status(500).send({ message: "Error fetching orders", error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        let newOrder = new orderSchema(req.body);
        await newOrder.save();
        res.send(newOrder);
    } catch (error) {
        res.status(400).send({ message: "Error creating order", error: error.message });
    }
});

module.exports = router;
