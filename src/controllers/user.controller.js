import { registerUser, loginUser, generateToken } from "../services/user.service.js";

export const registerUserController = async (req, res) => {
  try {
    const user = await registerUser(req.body);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    if (error.code === "P2002") {
        return res.status(409).json({
            success: false,
            message: "Email is arleady registered",
        });
    }
    res.status(400).json({
        success: false,
        message: error.message,
    });
  }
};

export const loginUserController = async (req, res) => {
  try {
    const user = await loginUser(req.body);
    const token = generateToken(user);

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};