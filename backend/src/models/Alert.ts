import mongoose, { Schema, Document } from 'mongoose';

export enum AlertCondition {
  ABOVE = 'above',
  BELOW = 'below'
}

export interface IAlert extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  coinId: string;
  condition: AlertCondition;
  targetPrice: number;
  isActive: boolean;
  triggeredAt?: Date;
  note?: string;
  createdAt: Date;
  updatedAt: Date;
}

const alertSchema = new Schema<IAlert>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    coinId: {
      type: String,
      required: true,
      index: true
    },
    condition: {
      type: String,
      enum: Object.values(AlertCondition),
      required: true
    },
    targetPrice: {
      type: Number,
      required: true
    },
    isActive: {
      type: Boolean,
      default: true
    },
    triggeredAt: {
      type: Date,
      default: null
    },
    note: {
      type: String,
      default: null
    }
  },
  { timestamps: true }
);

export const Alert = mongoose.model<IAlert>('Alert', alertSchema);
