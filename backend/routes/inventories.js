let express = require('express');
let router = express.Router();
let inventorySchema = require('../schemas/inventories');

router.get('/', async (req, res) => {
    try { res.send(await inventorySchema.find({ isDeleted: false })); }
    catch (error) { res.status(500).send(error.message); }
});

router.post('/', async (req, res) => {
    try { res.send(await new inventorySchema(req.body).save()); }
    catch (error) { res.status(400).send(error.message); }
});

module.exports = router;
