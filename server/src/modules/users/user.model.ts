import { Schema, model, Document, Types } from "mongoose";

export interface IUser extends Document {
  _id: Types.ObjectId;   // 👈 tambahkan ini
  email: string;
  name: string;
  password_hash: string;
  role: "HEAD" | "SENIOR" | "JUNIOR";
  expertise_level: "LOW" | "MID" | "HIGH";
}

const UserSchema = new Schema<IUser>(
  {
    email: { type: String, unique: true, required: true },
    name: { type: String, required: true },
    password_hash: { type: String, required: true },
    role: {
      type: String,
      enum: ["HEAD", "SENIOR", "JUNIOR"],
      default: "JUNIOR",
    },
    expertise_level: {
      type: String,
      enum: ["LOW", "MID", "HIGH"],
      default: "MID",
    },
  },
  { timestamps: true }
);

export const User = model<IUser>("User", UserSchema);
