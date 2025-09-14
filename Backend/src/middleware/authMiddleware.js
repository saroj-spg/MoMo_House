const jwt = require("jsonwebtoken");

const User = require("../model/userModel");
const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1];
    const decodedToken = jwt.verify(
      token,
      "iukgaefbjabhfuqhbefouqbyefoubyqefoiubyqefoyqbofcy"
    );
    const userInfo = await User.findById({ _id: decodedToken.id });
    req.userInfo = userInfo;
    console.log(decodedToken.id);
    next();
  } catch (error) {
    console.log(error);
    return res.status(401).json({ message: "Inavalid token" });
  }
};

module.exports = authMiddleware;
