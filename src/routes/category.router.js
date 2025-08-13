const { Router } = require("express");
const categoryController = require("../controllers/category.controller");

const router = Router();

router.get('/', categoryController.getCategories);
router.get('/:slug', categoryController.getCategoryBySlug);


module.exports = router;
