const validatePagination = (req, res, next) => {
    const { page: pageParam, limit: limitParam } = req.query;
    //const pageParam = req.query.page;
    // const limitParam = req.query.limit;
// pageParam
//    ↓
// raw value supplied by user

// page
//    ↓
// validated/converted value we'll actually use

    const page = pageParam === undefined
        ? 1
        : Number(pageParam);

    const limit = limitParam === undefined
        ? 10
        : Number(limitParam);

    if (
        !Number.isInteger(page) ||
        !Number.isInteger(limit) ||
        page < 1 ||
        limit < 1 ||
        limit > 100
    ) {
        return res.status(400).json({
            message: "Invalid pagination values"
        });
    }

    req.pagination = { page, limit };

    next();
};
module.exports = validatePagination;