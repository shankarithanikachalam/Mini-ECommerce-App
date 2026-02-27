const express = require('express');
const { getProducts, getSingleProducts } = require('../controllers/productsController');
const router = express.Router();

router.route('/products').get(getProducts);
router.route('/products/:id').get(getSingleProducts);

module.exports = router;// export default router; 
