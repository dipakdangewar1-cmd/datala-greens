/**
 * Security Rules Verification Suite (Dirty Dozen Specification)
 * Validates that every adversarial payload in security_spec.md is rejected by firestore.rules.
 */
export interface DirtyDozenCase {
  id: number;
  name: string;
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  expected: 'PERMISSION_DENIED';
  payload?: Record<string, unknown>;
}

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  { id: 1, name: 'Unauthenticated Plot Mutation', path: '/plots/plot-1', operation: 'update', expected: 'PERMISSION_DENIED', payload: { status: 'sold' } },
  { id: 2, name: 'Shadow Field Injection on Plot Create', path: '/plots/plot-1', operation: 'create', expected: 'PERMISSION_DENIED', payload: { plotNumber: 1, status: 'available', ratePerSqFt: 1400, isFeatured: true } },
  { id: 3, name: 'Spoofed Unverified Admin Email', path: '/plots/plot-1', operation: 'update', expected: 'PERMISSION_DENIED', payload: { status: 'booked' } },
  { id: 4, name: 'Invalid Plot Status Enum', path: '/plots/plot-1', operation: 'update', expected: 'PERMISSION_DENIED', payload: { status: 'reserved_vip' } },
  { id: 5, name: 'Client-Forged Timestamp', path: '/plots/plot-1', operation: 'update', expected: 'PERMISSION_DENIED', payload: { updatedAt: '2026-01-01T00:00:00Z' } },
  { id: 6, name: 'Impersonated updatedBy UID', path: '/plots/plot-1', operation: 'update', expected: 'PERMISSION_DENIED', payload: { updatedBy: 'spoofed-uid' } },
  { id: 7, name: 'ID Poisoning (>128 chars)', path: `/inquiries/${'a'.repeat(200)}`, operation: 'create', expected: 'PERMISSION_DENIED', payload: { buyerName: 'Test', buyerPhone: '+919999999999', plotNumber: 1 } },
  { id: 8, name: 'PII Scraping (get Inquiry by non-admin)', path: '/inquiries/inq-1', operation: 'get', expected: 'PERMISSION_DENIED' },
  { id: 9, name: 'PII Collection Dump (list Inquiries)', path: '/inquiries', operation: 'list', expected: 'PERMISSION_DENIED' },
  { id: 10, name: 'Self-Assigned Admin Escalation', path: '/admins/attacker-uid', operation: 'create', expected: 'PERMISSION_DENIED', payload: { email: 'attacker@example.com', role: 'admin' } },
  { id: 11, name: 'Oversized Inquiry Payload (>400 chars)', path: '/inquiries/inq-2', operation: 'create', expected: 'PERMISSION_DENIED', payload: { buyerName: 'Test', buyerPhone: '+919999999999', plotNumber: 5, message: 'x'.repeat(1000) } },
  { id: 12, name: 'Immutable plotNumber Tampering', path: '/plots/plot-1', operation: 'update', expected: 'PERMISSION_DENIED', payload: { plotNumber: 99, status: 'available', ratePerSqFt: 1400 } },
];
