import mongoose, { Schema, Document } from "mongoose";

export interface ISession extends Document {
  user_id: mongoose.Types.ObjectId;
  criteria: any[];
  alternatives: any[];
  result: any;
  createdAt: Date;
  updatedAt: Date;
}

const SessionSchema = new Schema<ISession>(
  {
    user_id: { type: Schema.Types.ObjectId, ref: "User", required: true },

    // array bebas (bisa object apapun)
    criteria: { type: [Object], required: true },
    alternatives: { type: [Object], required: true },

    // object bebas
    result: { type: Object, required: true },
  },
  { timestamps: true }
);

export const Session = mongoose.model<ISession>("Session", SessionSchema);
