import mongoose, { Document, Schema, Model, Types } from "mongoose";

export interface IUser extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password?: string;
  githubId?: string;
}

// Define schema
const UserSchema: Schema<IUser> = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String },
    githubId: { type: String },
  },
  { timestamps: true }
);

// Create model with proper typing
const User: Model<IUser> = mongoose.model<IUser>("User", UserSchema);

export default User;
