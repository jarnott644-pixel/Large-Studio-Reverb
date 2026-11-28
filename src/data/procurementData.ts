import { PurchaseOrderRecord } from '../types';

export const COMMITTED_PURCHASE_ORDERS: PurchaseOrderRecord[] = [
  {
    purchase_order_id: 'PO-2026-AETHER-001',
    vendor: 'NVIDIA Corporation / OEM Integrator',
    category: 'SILICON_COMPUTE',
    status: 'EXECUTED_PENDING_DELIVERY',
    executed_at_utc: '2026-09-16T14:18:00Z',
    items: [
      {
        description: 'HGX B200 / H200 Liquid-Capable Compute Boards',
        quantity_units: 25000,
        unit_cost_cad: 22400.0,
        total_cad: 560000000.0,
        delivery_schedule: 'Tranche 1 (6,250 units Q4 2026; 18,750 units Q1 2027)'
      }
    ],
    payment_terms: '20% Deposit upon PO execution, balance upon factory acceptance test.',
    deposit_amount_cad: 112000000.0,
    balance_upon_fat_cad: 448000000.0
  },
  {
    purchase_order_id: 'PO-2026-AETHER-002',
    vendor: 'Engineered Dielectric Fluids Inc.',
    category: 'DIELECTRIC_COOLANT',
    status: 'IN_PRODUCTION',
    executed_at_utc: '2026-09-16T14:18:00Z',
    items: [
      {
        description: 'Synthetic Two-Phase Hydrocarbon Dielectric Coolant (Low GWP)',
        volume_liters: 450000,
        unit_cost_per_liter_cad: 18.5,
        total_cad: 8325000.0,
        delivery_schedule: 'Staggered delivery starting Oct 15, 2026'
      }
    ],
    payment_terms: 'Net 30 upon delivery of certified ISO tank containers.',
    deposit_amount_cad: 1665000.0,
    balance_upon_fat_cad: 6660000.0
  }
];

export const PROCUREMENT_METRICS = {
  totalCommittedCapexCAD: 568325000.0,
  siliconComputeCapexCAD: 560000000.0,
  dielectricCoolantCapexCAD: 8325000.0,
  totalImmediateDepositCAD: 112000000.0, // 20% on PO-001
  totalBalanceUponFATCAD: 448000000.0,
  totalComputeUnits: 25000,
  totalCoolantLiters: 450000,
  tranche1DeliveryUnitsQ4_2026: 6250,
  tranche1DeliveryUnitsQ1_2027: 18750,
  fluidDeliveryStartDate: 'Oct 15, 2026',
  syndicateDepositCoverageBase150M: 1.34, // $150M Base syndicate covers $112M deposit 1.34x
  syndicateDepositCoverageAccordion250M: 2.23 // $250M Accordion covers $112M deposit 2.23x
};
