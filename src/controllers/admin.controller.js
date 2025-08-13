const Category = require("../models/Category");
const Product = require("../models/Product");
const { generateSlug } = require("../utils/slug");

module.exports = {
  async createCategory(req, res) {
    const category = await Category.create({
      name: req.body.name,
      slug: generateSlug(`${req.body.name}-${Date.now()}`),
      banner: req.body.banner,
    });

    res.status(200).json({ message: "Create category success", category });
  },
  async getCategories(req, res) {
    const categories = await Category.find({});


    res.status(200).json({
      message: "Get categories success",
      data: categories
    });
  },
  async createProduct(req, res) {
    const product = await Product.create({
      title: req.body.title,
      slug: generateSlug(`${req.body.title}-${Date.now()}`),
      images: req.body.images,
      price: req.body.price,
      salePrice: req.body.salePrice,
      status: "Active",
      description: req.body.description,
      category: req.body.category
    });

    res.status(200).json({ message: "Create category success", category: product });
  },
  async getProducts(req, res) {
    const products = await Product.find({}).populate("category").sort({ createdAt: -1 });


    res.status(200).json({
      data: products
    });
  },
}