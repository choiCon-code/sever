const { Router } = require("express");
const orderController = require("../controllers/order.controller");

const router = Router();

router.post('/checkout', orderController.checkout);

module.exports = router;
