module.exports = function validatePaginateQueryParams(req, res, next) {
  const { page, limit } = req.query;

  if (page !== undefined && (!Number.isInteger(Number(page)) || Number(page) < 1)) {
    return res.status(400).json({ message: "page must be an integer >= 1" });
  }

  if (limit !== undefined && (!Number.isInteger(Number(limit)) || Number(limit) < 1)) {
    return res.status(400).json({ message: "limit must be an integer >= 1" });
  }

  return next();
};
