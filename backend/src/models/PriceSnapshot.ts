import mongoose, { Schema, Document } from 'mongoose';

export interface IPriceSnapshot extends Document {
  _id: mongoose.Types.ObjectId;
  coinId: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  marketCap: number;
  volatility: number;
  correlation?: Record<string, number>;
  fetchedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const priceSnapshotSchema = new Schema<IPriceSnapshot>(
  {
    coinId: {
      type: String,
      required: true,
      index: true
    },
    symbol: {
      type: String,
      required: true
    },
    name: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    change24h: {
      type: Number,
      required: true
    },
    marketCap: {
      type: Number,
      required: true
    },
    volatility: {
      type: Number,
      required: true
    },
    correlation: {
      type: Schema.Types.Mixed,
      default: {}
    },
    fetchedAt: {
      type: Date,
      default: Date.now,
      index: true
    }
  },
  { timestamps: true }
);

export const PriceSnapshot = mongoose.model<IPriceSnapshot>('PriceSnapshot', priceSnapshotSchema);
