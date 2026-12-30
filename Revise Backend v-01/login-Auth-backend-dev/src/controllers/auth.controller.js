const userModel = require("../model/user.model");
const jwt = require("jsonwebtoken")



async function regUser(req, res) {
    const { username, email, password } = req.body;

    const isuserAlreadyExist = await userModel.findOne({
        email
    })
    if(isuserAlreadyExist){
        return res.status(409).json({
            message: "User already exists"
        })
    }
 
    const user = await userModel.create({
        username, email, password
    })

    const token = jwt.sign({
        id: user._id
    }, process.env.JWT_SECRET)

    res.cookie("lolo",token);

    res.status(201).json({
        message: "User Registered successfully",
        user, token
    })
}



module.exports = { regUser };