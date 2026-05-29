import User from "../models/userSchema.js";


const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body

        const newUser = await User.create({ username, email, password })
        res.status(201).json({
            success: true,
            message: 'User registered Succcessfully',
            user: newUser
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Validation Failed!",
            error: error.message
        })
    }
}
export { registerUser }