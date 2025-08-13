const { Router } = require("express");

const authRouter = require("./auth.router");
const adminRouter = require("./admin.router");
const categoryRouter = require("./category.router");
const productRouter = require("./product.router");
const cartRouter = require("./cart.router");
const orderRouter = require("./order.router");


const { checkIsAdmin, checkUser } = require("../middleware");

const router = Router();

router.use("/auth", authRouter);
router.use("/categories", categoryRouter);
router.use("/products", productRouter);
router.use("/cart", checkUser, cartRouter);
router.use("/orders", checkUser, orderRouter);







router.use("/admin", checkUser, checkIsAdmin, adminRouter);


module.exports = router;
