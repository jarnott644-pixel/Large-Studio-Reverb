import { InstitutionalFundRecord, SyndicateSummary, Tranche1AllocationRecord, Tranche1SyndicateModel } from '../types';

export const INSTITUTIONAL_FUNDS_DATA: InstitutionalFundRecord[] = [
  {
    id: 'cppib',
    fundName: 'CPP Investments (CPPIB)',
    fundType: 'Sovereign Pension Fund',
    aumBillionsCAD: 632,
    docsViewed: 24,
    requestedAllocationMillionsCAD: 100.0,
    ndaSigned: true,
    intentScore: 99.0,
    status: 'TERM_SHEET_ISSUED',
    mandateFit: 'Tier-1 National Sovereign Infrastructure & High-Capacity Baseload Assets',
    primaryContact: 'Managing Director, Global Infrastructure'
  },
  {
    id: 'cdpq',
    fundName: 'CDPQ (Caisse de dépôt et placement)',
    fundType: 'Institutional Investor',
    aumBillionsCAD: 420,
    docsViewed: 21,
    requestedAllocationMillionsCAD: 60.0,
    ndaSigned: true,
    intentScore: 88.5,
    status: 'IC_REVIEW',
    mandateFit: 'Quebec Hydroelectric Integration & Sustainable Digital Economy Assets',
    primaryContact: 'Executive VP, Infrastructure & Energy Transition'
  },
  {
    id: 'brookfield',
    fundName: 'Brookfield Infrastructure Partners',
    fundType: 'Infrastructure Private Equity',
    aumBillionsCAD: 850,
    docsViewed: 18,
    requestedAllocationMillionsCAD: 75.0,
    ndaSigned: true,
    intentScore: 78.0,
    status: 'DUE_DILIGENCE_ACTIVE',
    mandateFit: 'Direct-to-Power Modular Enclaves & Hyperscale Infrastructure Platform',
    primaryContact: 'Senior Managing Partner, Digital Infrastructure'
  },
  {
    id: 'northland',
    fundName: 'Northland Power Venture Arm',
    fundType: 'Strategic Clean Energy',
    aumBillionsCAD: 12,
    docsViewed: 19,
    requestedAllocationMillionsCAD: 30.0,
    ndaSigned: true,
    intentScore: 67.1,
    status: 'DUE_DILIGENCE_ACTIVE',
    mandateFit: 'Clean Energy Co-Location, Thermal District Recovery & Green Microgrids',
    primaryContact: 'Head of Energy Technology & Corporate Venturing'
  },
  {
    id: 'otpp',
    fundName: "Ontario Teachers' Pension Plan (OTPP)",
    fundType: 'Pension Fund',
    aumBillionsCAD: 250,
    docsViewed: 15,
    requestedAllocationMillionsCAD: 50.0,
    ndaSigned: true,
    intentScore: 65.0,
    status: 'DUE_DILIGENCE_ACTIVE',
    mandateFit: 'Long-Duration Core Infrastructure, Canadian Innovation Capital & ESG',
    primaryContact: 'Managing Director, Infrastructure & Natural Resources'
  },
  {
    id: 'arc',
    fundName: 'ARC Financial Corp',
    fundType: 'Energy Transition Equity',
    aumBillionsCAD: 6,
    docsViewed: 12,
    requestedAllocationMillionsCAD: 25.0,
    ndaSigned: true,
    intentScore: 42.3,
    status: 'COMMITMENT_PENDING',
    mandateFit: 'Western Canadian Grid Balancing, Behind-the-Meter Natural Gas / Geothermal AI',
    primaryContact: 'Partner, Energy Transition & Decarbonization'
  }
];

export const calculateSyndicateSummary = (
  funds: InstitutionalFundRecord[],
  targetRaiseMillionsCAD: number = 300.0
): SyndicateSummary => {
  const totalRequestedAllocationCAD = funds.reduce((acc, f) => acc + f.requestedAllocationMillionsCAD, 0);
  const totalAumBillionsCAD = funds.reduce((acc, f) => acc + f.aumBillionsCAD, 0);
  const totalDocsViewed = funds.reduce((acc, f) => acc + f.docsViewed, 0);
  const ndaCount = funds.filter((f) => f.ndaSigned).length;
  const ndaExecutionRatePercent = funds.length > 0 ? (ndaCount / funds.length) * 100 : 0;
  
  // Weighted intent score based on requested allocation
  const weightedIntentScore =
    totalRequestedAllocationCAD > 0
      ? funds.reduce((acc, f) => acc + f.intentScore * f.requestedAllocationMillionsCAD, 0) /
        totalRequestedAllocationCAD
      : 0;

  const oversubscriptionMultiple =
    targetRaiseMillionsCAD > 0 ? totalRequestedAllocationCAD / targetRaiseMillionsCAD : 1;

  return {
    targetRaiseMillionsCAD,
    totalRequestedAllocationCAD,
    totalAumBillionsCAD,
    oversubscriptionMultiple: Number(oversubscriptionMultiple.toFixed(2)),
    averageIntentScore: Number(weightedIntentScore.toFixed(1)),
    ndaExecutionRatePercent: Number(ndaExecutionRatePercent.toFixed(0)),
    totalDocsViewed
  };
};

export const RAW_ASCII_TRANCHE_1_ALLOCATION_MODEL = `==================================================================================================
AETHER TRANCHE 1 SYNDICATE ALLOCATION MODEL (CAD Millions)
==================================================================================================
Institutional Investor    Requested ($M)   Base Pro-Rata ($150M Cap)   Upsized Accordion ($250M Cap)
--------------------------------------------------------------------------------------------------
CPPIB                         $100.0M               $44.12M                     $73.53M
CDPQ (Caisse)                  $60.0M               $26.47M                     $44.12M
Brookfield Infrastructure      $75.0M               $33.09M                     $55.15M
Ontario Teachers' (OTPP)       $50.0M               $22.06M                     $36.76M
Northland Power (Strategic)    $30.0M               $13.24M                     $22.06M
ARC Financial Corp             $25.0M               $11.03M                     $18.38M
--------------------------------------------------------------------------------------------------
TOTAL DEMAND                  $340.0M              $150.00M                    $250.00M
==================================================================================================`;

export const TRANCHE_1_ALLOCATION_DATA: Tranche1AllocationRecord[] = [
  {
    investorKey: 'cppib',
    institutionalInvestor: 'CPPIB',
    requestedM: 100.0,
    baseProRataM: 44.12,
    upsizedAccordionM: 73.53,
    baseSharePercent: 29.41,
    upsizedSharePercent: 29.41,
    requestedDemandSharePercent: 29.41,
  },
  {
    investorKey: 'cdpq',
    institutionalInvestor: 'CDPQ (Caisse)',
    requestedM: 60.0,
    baseProRataM: 26.47,
    upsizedAccordionM: 44.12,
    baseSharePercent: 17.65,
    upsizedSharePercent: 17.65,
    requestedDemandSharePercent: 17.65,
  },
  {
    investorKey: 'brookfield',
    institutionalInvestor: 'Brookfield Infrastructure',
    requestedM: 75.0,
    baseProRataM: 33.09,
    upsizedAccordionM: 55.15,
    baseSharePercent: 22.06,
    upsizedSharePercent: 22.06,
    requestedDemandSharePercent: 22.06,
  },
  {
    investorKey: 'otpp',
    institutionalInvestor: "Ontario Teachers' (OTPP)",
    requestedM: 50.0,
    baseProRataM: 22.06,
    upsizedAccordionM: 36.76,
    baseSharePercent: 14.71,
    upsizedSharePercent: 14.71,
    requestedDemandSharePercent: 14.71,
  },
  {
    investorKey: 'northland',
    institutionalInvestor: 'Northland Power (Strategic)',
    requestedM: 30.0,
    baseProRataM: 13.24,
    upsizedAccordionM: 22.06,
    baseSharePercent: 8.82,
    upsizedSharePercent: 8.82,
    requestedDemandSharePercent: 8.82,
  },
  {
    investorKey: 'arc',
    institutionalInvestor: 'ARC Financial Corp',
    requestedM: 25.0,
    baseProRataM: 11.03,
    upsizedAccordionM: 18.38,
    baseSharePercent: 7.35,
    upsizedSharePercent: 7.35,
    requestedDemandSharePercent: 7.35,
  },
];

export const TRANCHE_1_SYNDICATE_MODEL: Tranche1SyndicateModel = {
  title: 'AETHER TRANCHE 1 SYNDICATE ALLOCATION MODEL (CAD Millions)',
  totalDemandM: 340.0,
  baseCapM: 150.0,
  upsizedCapM: 250.0,
  oversubscriptionBaseMultiple: 2.27,
  oversubscriptionAccordionMultiple: 1.36,
  investors: TRANCHE_1_ALLOCATION_DATA,
};
