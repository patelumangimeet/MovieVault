const mongoose = require("mongoose");

module.exports = function validateMongoId(paramName = "id") {
  return function mongoIdValidator(req, res, next) {
    const value = req.params[paramName] || req.body[paramName];
    if (!value || !mongoose.Types.ObjectId.isValid(value)) {
      return res.status(400).json({ message: `${paramName} must be a valid MongoDB ID` });
    }
    return next();
  };
};
