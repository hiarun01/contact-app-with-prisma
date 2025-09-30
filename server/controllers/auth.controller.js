import {PrismaClient} from "@prisma/client";

const Prisma = new PrismaClient();

// Login

export const login = async (req, res) => {
  const {username, password} = req.body;
  if (!username || !password) {
    return res
      .status(400)
      .json({message: "Username and password are required"});
  }

  const user = await Prisma.users.findUnique({where: {username}});
};

// Register

export const register = async (req, res) => {
  const {username, password} = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({message: "Username and password are required"});
  }

//   Check if user already exists
    const existingUser = await Prisma.users.findUnique({where: {username}});
    if (existingUser) {
      return res.status(409).json({message: "Username already exists"});
    }

  //   await Prisma.users.create({data: {username, password}});

  return res.status(201).json({
    success: true,
    message: "Account created successfully",
  });
};

export const logout = (req, res) => {
  // Implement logout logic here
  res.status(200).json({message: "Logout successful"});
};
