const { Router } = require("express");
const cartController = require("../controllers/cart.controller");

const router = Router();

router.get('/', cartController.getCart);
router.post('/', cartController.addToCart);

router.put('/:id/update-qty', cartController.updateQuantityCart);

module.exports = router;
