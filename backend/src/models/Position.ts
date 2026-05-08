import mongoose, { Schema, Document } from 'mongoose';

export interface IPosition extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  coinId: string;
  quantity: number;
  purchasePrice: number;
  createdAt: Date;
  updatedAt: Date;
}

const positionSchema = new Schema<IPosition>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    coinId: {
      type: String,
      required: true
    },
    quantity: {
      type: Number,
      required: true
    },
    purchasePrice: {
      type: Number,
      required: true
    }
  },
  { timestamps: true }
);

export const Position = mongoose.model<IPosition>('Position', positionSchema);
