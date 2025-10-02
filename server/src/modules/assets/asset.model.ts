import { Schema, model, Document, Types } from "mongoose";

export interface IAsset extends Document {
  _id: Types.ObjectId;
  symbol: string;
  name: string;
  type: "STOCK" | "BOND" | "COMMODITY" | "CRYPTO" | "ETF" | "OTHER";
  financial_data: {
    expected_return?: number;
    volatility?: number;
    market_cap?: number;
    liquidity_score?: number;
    beta?: number;
    pe_ratio?: number;
  };
  created_by: Types.ObjectId;
}

const AssetSchema = new Schema<IAsset>(
  {
    symbol: { type: String, required: true },
    name: { type: String, required: true },
    type: {
      type: String,
      enum: ["STOCK", "BOND", "COMMODITY", "CRYPTO", "ETF", "OTHER"],
      required: true,
    },
    financial_data: {
      expected_return: Number,
      volatility: Number,
      market_cap: Number,
      liquidity_score: Number,
      beta: Number,
      pe_ratio: Number,
    },
    created_by: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export const Asset = model<IAsset>("Asset", AssetSchema);
