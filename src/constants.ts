/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Producer, CollectionCenter, DeliveryRecord, PaymentRecord } from './types';

export const CENTERS: CollectionCenter[] = [
  { id: 'c-1', name: 'Othaya Central Factory', county: 'Nyeri', manager: 'Benson Njau' },
  { id: 'c-2', name: 'Gatuya Coffee Coop', county: 'Murang\'a', manager: 'Grace Wairimu' },
  { id: 'c-3', name: 'Limuru Dairy Hub', county: 'Kiambu', manager: 'Patrick Karani' },
];

export const PRODUCERS: Producer[] = [
  { id: 'p-1', name: 'Samuel Gichuru', phone: '+254 711 000 111', category: 'Coffee', centerId: 'c-1', status: 'active', avatar: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=100&h=100&fit=crop&crop=face' },
  { id: 'p-2', name: 'Jane Muthoni', phone: '+254 722 555 666', category: 'Tea', centerId: 'c-2', status: 'active', avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=100&h=100&fit=crop&crop=face' },
  { id: 'p-3', name: 'Moses Otieno', phone: '+254 733 999 000', category: 'Dairy', centerId: 'c-3', status: 'active', avatar: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?w=100&h=100&fit=crop&crop=face' },
  { id: 'p-4', name: 'Elizabeth Njeri', phone: '+254 700 123 456', category: 'Coffee', centerId: 'c-1', status: 'active', avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=100&h=100&fit=crop&crop=face' },
];

export const MOCK_DELIVERIES: DeliveryRecord[] = [
  { id: 'del-1', producerId: 'p-1', producerName: 'Samuel Gichuru', weight: 45.5, grade: 'A', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(), origin: 'whatsapp', paymentStatus: 'pending' },
  { id: 'del-2', producerId: 'p-2', producerName: 'Jane Muthoni', weight: 12.2, grade: 'B', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), origin: 'whatsapp', paymentStatus: 'settled' },
];

export const MOCK_PAYMENTS: PaymentRecord[] = [
  { id: 'pay-1', producerId: 'p-1', period: 'Week 18, 2026', amount: 8450, transactionRef: 'MPESA-XYZ-992', status: 'completed' },
];

export const SCHEMA_DOCS = [
  { table: 'producers', description: 'Core farmer profiles and KYC data', fields: ['id', 'name', 'phone', 'category', 'status'] },
  { table: 'deliveries', description: 'Real-time weight logs via WhatsApp/IoT webhooks', fields: ['id', 'producer_id', 'weight_kg', 'grade', 'timestamp'] },
  { table: 'payments', description: 'M-Pesa B2C integration logs', fields: ['id', 'producer_id', 'amount', 'm_pesa_ref', 'status'] },
];

export const API_ENDPOINTS = [
  { method: 'POST', path: '/api/v1/webhooks/whatsapp', description: 'Receives harvest weights from field agents' },
  { method: 'GET', path: '/api/v1/producers/:id/statement', description: 'Returns PDF statement of all seasonal deliveries' },
  { method: 'POST', path: '/api/v1/payments/disburse', description: 'Triggers Daraja API for M-Pesa disbursement' },
];
