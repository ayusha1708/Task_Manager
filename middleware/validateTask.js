const validation = (req, res, next) => {

    if (req.method === "POST") {

        if (!req.body.title || req.body.title.trim() === "") {
            return res.status(400).json({
                message: "Title is required"
            });
        }

    }

    if (req.method === "PUT" || req.method === "PATCH") {

        if (
            req.body.title === undefined &&
            req.body.completed === undefined
        ) {
            return res.status(400).json({
                message: "Nothing to update"
            });
        }
    }

    next();
};
module.exports = validation;


