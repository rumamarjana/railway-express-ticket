import { ObjectId, Long } from 'mongodb';
import { db } from '../../config/db.ts';

export interface PaymentAmount {
  amountMinor: Long;
  currency: 'BDT';
}

export interface Payment {
  _id: string;
  bookingId: ObjectId;

  provider: 'SSLCOMMERZ';
  providerTransactionId: string;
  providerValidationId?: string | null;

  status: 'SUCCEEDED';

  amount: PaymentAmount;

  receivedAt: string;
  createdAt: string;
  updatedAt: string;
}

  export const paymentCollection =db.collection<Payment>('payments');