
const express = require('express');
const router = express.Router();
const productCtrl = require('../controllers/productController');
const auth = require('../middlewares/authMiddleware'); // Middleware import karein


router.get('/', productCtrl.getProducts);           // Saare products dekhne ke liye
router.get('/:id', productCtrl.getProductById);    // Ek product dekhne ke liye


router.post('/', auth, productCtrl.createProduct);
router.put('/:id', auth, productCtrl.updateProduct);
router.delete('/:id', auth, productCtrl.deleteProduct);

module.exports = router;