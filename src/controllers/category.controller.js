const Category = require("../models/Category");

module.exports = {
  async getCategories(req, res) {
    const categories = await Category.find({});

    res.status(200).json({
      message: "Get categories success",
      data: categories
    });
  },
  async getCategoryBySlug(req, res) {
    const { slug } = req.params;
    const category = await Category.findOne({
      slug
    });

    if(!category) {
      return res.status(400).json({
        message: 'Slug not found'
      });
    }


    res.send({
      data: category
    });
  }
}
