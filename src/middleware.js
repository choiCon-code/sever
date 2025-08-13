const { verify } = require("./utils/jwt");


// user middleware check header Authorization and verify
const checkUser = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if(!authHeader) {
    return res.status(401).json({ message: "Unauthorized" })
  }

  const token = authHeader.split(" ")[1];
  const payload = verify(token);

  if(!payload) {
    return res.status(401).json({ message: "Unauthorized" })
  }

  req.user = payload;
  next();
};

const checkIsAdmin = (req, res, next) => {
  if(req?.user?.role !== 1) {
    return res.status(403).json({ message: "Forbidden" });
  }


  next();
}


module.exports = { checkUser, checkIsAdmin };