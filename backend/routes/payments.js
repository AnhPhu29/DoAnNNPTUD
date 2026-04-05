let express = require('express');
let router = express.Router();
let paymentSchema = require('../schemas/payments');

router.get('/', async (req, res) => {
    try { res.send(await paymentSchema.find({ })); }
    catch (error) { res.status(500).send(error.message); }
});

router.post('/', async (req, res) => {
    try { res.send(await new paymentSchema(req.body).save()); }
    catch (error) { res.status(400).send(error.message); }
});

module.exports = router;
