const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const User = require("../models/User");

const SECRET = process.env.JWT_SECRET;



// REGISTER
exports.register = async (req, resp) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return resp.status(400).send("email and password required");
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        return resp.status(400).send("email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        email,
        password: hashedPassword
    });

    resp.json({
        id: user._id,
        email: user.email
    });

};



// LOGIN
exports.login = async (req, resp) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return resp.status(400).send("email and password required");
    }

    const user = await User.findOne({ email });

    if (!user) {
        return resp.status(404).send("user not found");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return resp.status(401).send("invalid password");
    }

    const token = jwt.sign(
        {
            id: user._id
        },
        SECRET,
        { expiresIn: "1h" }
    );

    resp.json({
        token
    });

};