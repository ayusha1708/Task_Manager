const validateTaskQuery = (req, res, next) => {

    const { completed } = req.query;

    if (
        completed !== undefined &&
        completed !== "true" &&
        completed !== "false"
    ) {
        return res.status(400).json({
            message: "completed must be true or false"
        });
    }

    next();
};

module.exports = validateTaskQuery;