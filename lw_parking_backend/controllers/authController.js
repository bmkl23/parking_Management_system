const userService = require("../services/userService");

const register = async (req, res, next) => {
  try {
    const { name, email, mobile, password } = req.body;
    const userData = await userService.registerUser({ name, email, mobile, password });
    res.status(201).json(userData);
  } catch (error) {
 
    next(error); 
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const userData = await userService.loginUser({ email, password });
    res.status(200).json(userData);
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login };
