/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Producer {
  id: string;
  name: string;
  phone: string;
  category: 'Coffee' | 'Dairy' | 'Tea';
  centerId: string;
  status: 'active' | 'suspended';
  avatar: string;
}

export interface CollectionCenter {
  id: string;
  name: string;
  county: string;
  manager: string;
}

export interface DeliveryRecord {
  id: string;
  producerId: string;
  producerName: string;
  weight: number;
  grade: 'A' | 'B' | 'C';
  timestamp: string;
  origin: 'whatsapp' | 'scale-iot';
  paymentStatus: 'pending' | 'settled';
}

export interface PaymentRecord {
  id: string;
  producerId: string;
  period: string;
  amount: number;
  transactionRef: string;
  status: 'pending' | 'completed' | 'failed';
}

export interface WebhookEvent {
  id: string;
  type: 'WEIGHT_LOG' | 'QUALITY_ALERT' | 'PAYMENT_PROCESSED';
  payload: any;
  timestamp: string;
}
