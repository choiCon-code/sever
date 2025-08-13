const Product = require("../models/Product");

module.exports = {
  async getProducts(req, res) {
    const products = await Product
      .find({})
      .select({
        _id: 1,
        title: 1,
        status: 1,
        slug: 1,
        images: 1,
        price: 1,
        salePrice: 1,
        category: 1,
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      data: products
    });
  },
  async getProductBySlug(req, res) {
    const { slug } = req.params;
    const product = await Product.findOne({
      slug
    }).populate('category');

    if(!product) {
      return res.status(400).json({
        message: 'Product not found'
      });
    }


    res.send({
      data: product
    });
  }
}
