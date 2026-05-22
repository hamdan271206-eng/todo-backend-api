const { validationResult } = require("express-validator");

function validate(req, resp, next){

    const errors = validationResult(req);

    if(!errors.isEmpty()) {

        return resp.status(400).json({
            success: false,
            errors: errors.array().map(err => err.msg)
        });

    }

    next();
}

module.exports = validate;