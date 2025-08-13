const User = require("../models/User");
const { hash, compare } = require("../utils/bcrypt");
const { generate } = require("../utils/jwt");

module.exports = {
  async register(req, res) {
    const { firstName, lastName, gender, birthday, email, password } = req.body;
    console.log(firstName, lastName, gender, birthday, email, password);


    const row = await User.findOne({
      email: email
    });

    if(row) {
      // Email already exists
      return res.status(400).json({
        message: "Email đã tồn tại."
      });
    }

    const passwordHashed = await hash(password);

    const user = await User.create({
      firstName,
      lastName,
      gender,
      birthday: new Date(birthday),
      email,
      password: passwordHashed,
      role: 0,
    });

    const token = await generate({
      _id: user._id,
      role: user.role
    });

    return res.status(201).json({
      data: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
        token: token,
      }
    });
  },
  async login(req, res) {
    const { email, password } = req.body;

    const user = await User.findOne({
      email: email
    });

    if(!user) {
      return res.status(400).json({
        message: "Email khong ton tai."
      });
    }

    const isValid = await compare(password, user.password);

    if(!isValid) {
      return res.status(400).json({
        message: "Mat khau khong dung."
      });
    }

    const token = await generate({
      _id: user._id,
      role: user.role
    });

    return res.status(200).json({
      data: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
        token: token,
      }
    });
  }
};
