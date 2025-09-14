const { createProduct, getProduct, getProducts, deleteProduct, updateProduct } = require('../controller/productController');
const express = require('express');
const router = express.Router();
const upload = require('../multer/upload');


router.post('/createProduct', upload.single("image"), createProduct);


router.get('/getProduct/:id', getProduct);

// Route to get all products
router.get('/getProducts', getProducts);

// Route to delete a product by ID
router.delete('/deleteProduct/:id', deleteProduct);   

// Route to update a product by ID 
router.put('/updateProduct/:id', upload.single("image"), updateProduct); 

module.exports = router;
