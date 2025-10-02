import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User, IUser } from "../users/user.model.js";
import { env } from "../../config/env.js";

export async function register(email: string, name: string, password: string) {
  const exists = await User.findOne({ email });
  if (exists) throw new Error("Email already registered");

  const password_hash = await bcrypt.hash(password, 10);
  const user = await User.create({ email, name, password_hash });
  return user;
}

export async function login(email: string, password: string) {
  const user = (await User.findOne({ email })) as IUser | null;
  if (!user) throw new Error("Invalid credentials");

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) throw new Error("Invalid credentials");

  const token = jwt.sign(
    { sub: user._id.toString(), role: user.role },
    env.JWT_SECRET,
    { expiresIn: "2d" }
  );

  return { user, token };
}
