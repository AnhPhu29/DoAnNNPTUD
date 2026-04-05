let express = require('express');
let router = express.Router();
let reservationSchema = require('../schemas/reservations');

router.get('/', async (req, res) => {
    try { res.send(await reservationSchema.find({ isDeleted: false })); }
    catch (error) { res.status(500).send(error.message); }
});

router.post('/', async (req, res) => {
    try { res.send(await new reservationSchema(req.body).save()); }
    catch (error) { res.status(400).send(error.message); }
});

module.exports = router;
