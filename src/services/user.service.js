import prisma from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const registerUser = async (userData) => {
  const hashedPassword = await bcrypt.hash(userData.password, 10);

  return await prisma.user.create({
    data: {
      name: userData.name,
      email: userData.email,
      password: hashedPassword,
    },
  });
};

export const loginUser = async (userData) => {
  // Find the user using their email
  const user = await prisma.user.findUnique({
    where: {
      email: userData.email,
    },
  });

  // Check whether the user exists
  if (!user) {
    throw new Error("Invalid email or password");
  }

  // Compare the entered password with the hashed password
  const isPasswordValid = await bcrypt.compare(
    userData.password,
    user.password
  );

  if (!isPasswordValid) {
    throw new Error("Invalid email or password");
  }

  return user;
};
export const generateToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    }
  );
};