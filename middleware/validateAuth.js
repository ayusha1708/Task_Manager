const validateAuth = (type) => {

    return (req, res, next) => {

        const { name, email, password } = req.body;

       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;

        if (type === "register") {

            // name validation
            if (!name || name.trim() === "") {
    return res.status(400).json({
        message: "Name is required"
    });
}


            // email validation
            if (!email || !emailRegex.test(email)) {
    return res.status(400).json({
        message: "Valid email is required"
    });
}

            // password validation
            if (!password || !passwordRegex.test(password)) {
    return res.status(400).json({
        message: "Password does not meet requirements"
    });
}
        }

        if (type === "login") {

            // email validation

            // password validation
            if (!email || !emailRegex.test(email)) {
    return res.status(400).json({
        message: "Valid email is required"
    });
}

if (!password) {
    return res.status(400).json({
        message: "Password is required"
    });
}
        }

        next();
    };
};

module.exports = validateAuth;