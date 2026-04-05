let express = require('express');
let router = express.Router();
let reviewSchema = require('../schemas/reviews');

router.get('/', async (req, res) => {
    try {
        res.send(await reviewSchema.find({ isDeleted: false }));
    } catch (error) { res.status(500).send(error.message); }
});

router.post('/', async (req, res) => {
    try {
        let newData = new reviewSchema(req.body);
        await newData.save();
        res.send(newData);
    } catch (error) { res.status(400).send(error.message); }
});

module.exports = router;
