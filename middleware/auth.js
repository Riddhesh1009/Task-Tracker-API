const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    console.log(`[AUTH] Blocked access to: ${req.originalUrl} - No Token Provided`);
    return res.status(401).json({ message: 'Access Denied: Token Missing' });
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified; // Contains { id: user_id }
    next();
  } catch (error) {
    console.error("JWT Verification Error:", error.message);
    res.status(403).json({ message: 'Invalid or Expired Token' });
  }
};