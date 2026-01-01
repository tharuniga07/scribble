const jwt = require('jsonwebtoken')

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
    if (err) return res.sendStatus(401);
    req.user = user;
    next();
  });
}

function requireAdmin(req, res, next) {
  if (req.user?.user?.role !== "admin") {
    return res.status(403).json({
      error: true,
      message: "Admin access required",
    });
  }
  next();
}

function validate(requiredFields, source = "body") {
  return (req, res, next) => {
    for (const field of requiredFields) {
      if (!req[source][field]) {
        return res.status(400).json({
          error: true,
          message: `${field} is required`,
        });
      }
    }
    next();
  };
}


module.exports = {
  authenticateToken,
  requireAdmin,
  validate,
};
