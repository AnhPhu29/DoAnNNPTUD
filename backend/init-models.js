const mongoose = require('mongoose');

// Import all models
require('./schemas/carts');
require('./schemas/categories');
require('./schemas/coupons');
require('./schemas/inventories');
require('./schemas/messages');
require('./schemas/orders');
require('./schemas/payments');
require('./schemas/products');
require('./schemas/reservations');
require('./schemas/reviews');
require('./schemas/roles');
require('./schemas/users');

async function initDb() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect('mongodb://localhost:27017/NNPTUD-S3');
    console.log('Connected.');

    const models = mongoose.modelNames();
    console.log('Registered Models:', models);

    for (let modelName of models) {
      console.log(`Ensuring collection exists for model: ${modelName}`);
      await mongoose.model(modelName).createCollection();
    }

    console.log('Successfully created all collections in database!');
    process.exit(0);
  } catch (error) {
    console.error('Error initializing database:', error);
    process.exit(1);
  }
}

initDb();
