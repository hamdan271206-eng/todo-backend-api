const jwt = require("jsonwebtoken");

const SECRET_KEY = process.env.JWT_SECRET;

function authmiddleware(req, resp, next) {
    const authheader = req.headers.authorization;

    if (!authheader) {
        return resp.status(401).send("no token");
    }

    const token = authheader.split(" ")[1];

    if (!token) {
        return resp.status(401).send("bad token format");
    }

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded;
        next();
    } catch (err) {
        return resp.status(401).send("token not verified");
    }
}

module.exports = authmiddleware;