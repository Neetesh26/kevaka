import mongoose, { Schema, Document } from 'mongoose';

export interface IPriceHistory extends Document {
  _id: mongoose.Types.ObjectId;
  coinId: string;
  price: number;
  createdAt: Date;
}

const priceHistorySchema = new Schema<IPriceHistory>(
  {
    coinId: {
      type: String,
      required: true,
      index: true
    },
    price: {
      type: Number,
      required: true
    }
  },
  { timestamps: true }
);

priceHistorySchema.index({ coinId: 1, createdAt: -1 });

export const PriceHistory = mongoose.model<IPriceHistory>('PriceHistory', priceHistorySchema);
