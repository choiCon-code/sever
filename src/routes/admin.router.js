const { Router } = require("express");
const adminController = require("../controllers/admin.controller");

const router = Router();

router.get('/categories', adminController.getCategories);
router.post('/categories', adminController.createCategory);

router.get('/products', adminController.getProducts);
router.post('/products', adminController.createProduct);

module.exports = router;
