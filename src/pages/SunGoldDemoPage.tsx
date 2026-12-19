import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Download,
  QrCode,
  ScanLine,
  Search,
  ShieldAlert,
  Truck,
  X,
} from 'lucide-react';

type DemoView = 'dashboard' | 'inventory' | 'dispatches' | 'reports';
type LotStage = 'Intake' | 'Quality Check' | 'Packed' | 'Dispatched' | 'Delivered';
type DateRange = 'Today' | 'Last 7 Days' | 'Last 30 Days';

interface LotRow {
  lotId: string;
  humanCode: string;
  cooperative: string;
  forecastedKg: string;
  aggregatedKg: string;
  processorIntakeKg: string;
  moisture: string;
  variance: string;
  status: 'RECONCILED' | 'FLAGGED' | 'IN TRANSIT';
  timestamp: string;
}

interface SupplyLot {
  lotId: string;
  product: string;
  originHub: string;
  destination: string;
  quantityKg: number;
  stage: LotStage;
  driverVehicle: string;
  lastUpdated: string;
  checkpoints: Record<LotStage, string | null>;
}

interface DispatchItem {
  dispatchId: string;
  lotId: string;
  driverVehicle: string;
  route: string;
  status: 'In Transit' | 'Delivered' | 'Scheduled';
  etaOrDelivered: string;
}

interface ReconciliationRow {
  date: string;
  range: DateRange;
  lotId: string;
  route: string;
  unitsSentKg: number;
  unitsReceivedKg: number;
  variance: string;
  status: 'Reconciled' | 'Flagged';
}

const STAGES: LotStage[] = ['Intake', 'Quality Check', 'Packed', 'Dispatched', 'Delivered'];
const STAGE_LABELS: Record<LotStage, string> = {
  Intake: 'Intake / Received',
  'Quality Check': 'Quality Check Passed',
  Packed: 'Packed & QR Tagged',
  Dispatched: 'Dispatched',
  Delivered: 'Delivered & Signed',
};

const PIPELINE_STEPS = [
  'Plot Verified',
  'Harvest Forecast',
  'Cooperative Aggregation',
  'Delivery',
  'Processor Intake',
];

const KPIS = [
  {
    label: 'Verified Farmers',
    value: '842',
    sub: '91% de-duplicated via Fayda/Cooperative ID',
    accent: 'text-white',
  },
  {
    label: 'Verified Planted Area',
    value: '1,140 ha',
    sub: 'Oromia & Jimma cluster polygons',
    accent: 'text-white',
  },
  {
    label: 'Expected Seed Supply',
    value: '1,730 t',
    sub: 'Low: 1,520 t | High: 1,940 t',
    accent: 'text-cyan-400',
  },
  {
    label: 'Projected Crude Oil',
    value: '639 t',
    sub: '42% oil content · 88% extraction',
    accent: 'text-emerald-400',
  },
  {
    label: 'Flagged Exceptions',
    value: '1 Active Variance',
    sub: 'LOT-SG-2026-003',
    accent: 'text-amber-400',
  },
];

const COOPERATIVES = [
  {
    name: "Bishoftu Growers Coop (Ada'a Woreda)",
    farmers: '310 Farmers',
    area: '420 ha',
    forecasted: '638 t',
    aggregated: '485 t',
    verified: '96% verified',
    pct: 96,
  },
  {
    name: 'Adama Sun Coop (Adama Zuria)',
    farmers: '285 Farmers',
    area: '390 ha',
    forecasted: '592 t',
    aggregated: '440 t',
    verified: '84% verified',
    pct: 84,
  },
  {
    name: 'Jimma Edible Oil Union (Sekachekorsa)',
    farmers: '247 Farmers',
    area: '330 ha',
    forecasted: '500 t',
    aggregated: '360 t',
    verified: '78% verified',
    pct: 78,
  },
];

const LOT_ROWS: LotRow[] = [
  {
    lotId: 'LOT-SG-2026-001',
    humanCode: 'SG-ADA-26-0001-A',
    cooperative: 'Bishoftu Growers Coop',
    forecastedKg: '1,200 kg',
    aggregatedKg: '1,180 kg',
    processorIntakeKg: '1,175 kg',
    moisture: '8.2%',
    variance: '-0.4%',
    status: 'RECONCILED',
    timestamp: 'Dec 17, 2026 · 14:20 EAT',
  },
  {
    lotId: 'LOT-SG-2026-002',
    humanCode: 'SG-ADA-26-0002-B',
    cooperative: 'Bishoftu Growers Coop',
    forecastedKg: '950 kg',
    aggregatedKg: '940 kg',
    processorIntakeKg: '938 kg',
    moisture: '7.9%',
    variance: '-0.2%',
    status: 'RECONCILED',
    timestamp: 'Dec 17, 2026 · 16:05 EAT',
  },
  {
    lotId: 'LOT-SG-2026-003',
    humanCode: 'SG-ADM-26-0003-C',
    cooperative: 'Adama Sun Coop',
    forecastedKg: '1,500 kg',
    aggregatedKg: '1,450 kg',
    processorIntakeKg: '1,380 kg',
    moisture: '9.1%',
    variance: '-4.8%',
    status: 'FLAGGED',
    timestamp: 'Dec 18, 2026 · 16:42 EAT',
  },
  {
    lotId: 'LOT-SG-2026-004',
    humanCode: 'SG-ADM-26-0004-D',
    cooperative: 'Adama Sun Coop',
    forecastedKg: '1,100 kg',
    aggregatedKg: '1,090 kg',
    processorIntakeKg: '1,085 kg',
    moisture: '8.4%',
    variance: '-0.5%',
    status: 'RECONCILED',
    timestamp: 'Dec 18, 2026 · 17:10 EAT',
  },
  {
    lotId: 'LOT-SG-2026-005',
    humanCode: 'SG-JIM-26-0005-E',
    cooperative: 'Jimma Edible Oil Union',
    forecastedKg: '1,350 kg',
    aggregatedKg: '1,320 kg',
    processorIntakeKg: '1,316 kg',
    moisture: '8.6%',
    variance: '-0.3%',
    status: 'RECONCILED',
    timestamp: 'Dec 19, 2026 · 07:45 EAT',
  },
  {
    lotId: 'LOT-SG-2026-006',
    humanCode: 'SG-JIM-26-0006-F',
    cooperative: 'Jimma Edible Oil Union',
    forecastedKg: '880 kg',
    aggregatedKg: '870 kg',
    processorIntakeKg: 'Pending Transit',
    moisture: '8.0%',
    variance: '—',
    status: 'IN TRANSIT',
    timestamp: 'Dec 19, 2026 · 09:05 EAT',
  },
];

const INITIAL_SUPPLY_LOTS: SupplyLot[] = [
  {
    lotId: 'LOT-SG-2026-001',
    product: 'High-Oleic Sunflower Seed',
    originHub: 'Bishoftu Growers Coop',
    destination: 'Samanu Oil Processing (Gelan)',
    quantityKg: 1180,
    stage: 'Delivered',
    driverVehicle: 'Dawit Bekele · Isuzu FSR (OR-48219)',
    lastUpdated: 'Dec 17, 14:20 EAT',
    checkpoints: {
      Intake: 'Dec 16, 08:30 EAT',
      'Quality Check': 'Dec 16, 11:15 EAT',
      Packed: 'Dec 16, 15:00 EAT',
      Dispatched: 'Dec 17, 07:40 EAT',
      Delivered: 'Dec 17, 14:20 EAT',
    },
  },
  {
    lotId: 'LOT-SG-2026-002',
    product: 'High-Oleic Sunflower Seed',
    originHub: 'Bishoftu Growers Coop',
    destination: 'Samanu Oil Processing (Gelan)',
    quantityKg: 940,
    stage: 'Delivered',
    driverVehicle: 'Tadesse Alemu · SinoTruk (OR-31092)',
    lastUpdated: 'Dec 17, 16:05 EAT',
    checkpoints: {
      Intake: 'Dec 16, 09:10 EAT',
      'Quality Check': 'Dec 16, 12:00 EAT',
      Packed: 'Dec 16, 16:20 EAT',
      Dispatched: 'Dec 17, 08:15 EAT',
      Delivered: 'Dec 17, 16:05 EAT',
    },
  },
  {
    lotId: 'LOT-SG-2026-003',
    product: 'Standard Sunflower Seed',
    originHub: 'Adama Sun Coop',
    destination: 'Samanu Oil Processing (Gelan)',
    quantityKg: 1450,
    stage: 'Delivered',
    driverVehicle: 'Kebede Gemechu · Isuzu NPR (OR-77410)',
    lastUpdated: 'Dec 18, 16:42 EAT',
    checkpoints: {
      Intake: 'Dec 18, 09:14 EAT',
      'Quality Check': 'Dec 18, 10:30 EAT',
      Packed: 'Dec 18, 11:45 EAT',
      Dispatched: 'Dec 18, 13:10 EAT',
      Delivered: 'Dec 18, 16:42 EAT',
    },
  },
  {
    lotId: 'LOT-SG-2026-004',
    product: 'High-Oleic Sunflower Seed',
    originHub: 'Adama Sun Coop',
    destination: 'Samanu Oil Processing (Gelan)',
    quantityKg: 1090,
    stage: 'Delivered',
    driverVehicle: 'Dawit Bekele · Isuzu FSR (OR-48219)',
    lastUpdated: 'Dec 18, 17:10 EAT',
    checkpoints: {
      Intake: 'Dec 18, 09:50 EAT',
      'Quality Check': 'Dec 18, 11:05 EAT',
      Packed: 'Dec 18, 12:20 EAT',
      Dispatched: 'Dec 18, 13:45 EAT',
      Delivered: 'Dec 18, 17:10 EAT',
    },
  },
  {
    lotId: 'LOT-SG-2026-005',
    product: 'Sunflower Seed (Grade A)',
    originHub: 'Jimma Edible Oil Union',
    destination: 'Samanu Oil Processing (Gelan)',
    quantityKg: 1320,
    stage: 'Delivered',
    driverVehicle: 'Yonas Tsegaye · Volvo FH (ET-11984)',
    lastUpdated: 'Dec 19, 07:45 EAT',
    checkpoints: {
      Intake: 'Dec 18, 07:20 EAT',
      'Quality Check': 'Dec 18, 09:00 EAT',
      Packed: 'Dec 18, 11:30 EAT',
      Dispatched: 'Dec 18, 14:00 EAT',
      Delivered: 'Dec 19, 07:45 EAT',
    },
  },
  {
    lotId: 'LOT-SG-2026-006',
    product: 'Sunflower Seed (Grade A)',
    originHub: 'Jimma Edible Oil Union',
    destination: 'Samanu Oil Processing (Gelan)',
    quantityKg: 870,
    stage: 'Dispatched',
    driverVehicle: 'Mekonnen Feyisa · Isuzu FSR (OR-55201)',
    lastUpdated: 'Dec 19, 09:05 EAT',
    checkpoints: {
      Intake: 'Dec 18, 10:00 EAT',
      'Quality Check': 'Dec 18, 13:15 EAT',
      Packed: 'Dec 18, 16:40 EAT',
      Dispatched: 'Dec 19, 09:05 EAT',
      Delivered: null,
    },
  },
  {
    lotId: 'LOT-SG-2026-007',
    product: 'High-Oleic Sunflower Seed',
    originHub: 'Bishoftu Growers Coop',
    destination: 'Addis Edible Oil Refinery',
    quantityKg: 1620,
    stage: 'Dispatched',
    driverVehicle: 'Tadesse Alemu · SinoTruk (OR-31092)',
    lastUpdated: 'Dec 19, 10:12 EAT',
    checkpoints: {
      Intake: 'Dec 19, 06:30 EAT',
      'Quality Check': 'Dec 19, 07:45 EAT',
      Packed: 'Dec 19, 08:50 EAT',
      Dispatched: 'Dec 19, 10:12 EAT',
      Delivered: null,
    },
  },
  {
    lotId: 'LOT-SG-2026-008',
    product: 'Standard Sunflower Seed',
    originHub: 'Adama Sun Coop',
    destination: 'Samanu Oil Processing (Gelan)',
    quantityKg: 1240,
    stage: 'Packed',
    driverVehicle: 'Pending Assignment',
    lastUpdated: 'Dec 19, 11:00 EAT',
    checkpoints: {
      Intake: 'Dec 19, 07:10 EAT',
      'Quality Check': 'Dec 19, 09:20 EAT',
      Packed: 'Dec 19, 11:00 EAT',
      Dispatched: null,
      Delivered: null,
    },
  },
  {
    lotId: 'LOT-SG-2026-009',
    product: 'Sunflower Seed (Grade B)',
    originHub: 'Jimma Edible Oil Union',
    destination: 'Samanu Oil Processing (Gelan)',
    quantityKg: 980,
    stage: 'Quality Check',
    driverVehicle: 'Pending Assignment',
    lastUpdated: 'Dec 19, 11:45 EAT',
    checkpoints: {
      Intake: 'Dec 19, 08:40 EAT',
      'Quality Check': 'Dec 19, 11:45 EAT',
      Packed: null,
      Dispatched: null,
      Delivered: null,
    },
  },
  {
    lotId: 'LOT-SG-2026-010',
    product: 'High-Oleic Sunflower Seed',
    originHub: 'Bishoftu Growers Coop',
    destination: 'Samanu Oil Processing (Gelan)',
    quantityKg: 1510,
    stage: 'Intake',
    driverVehicle: 'Pending Assignment',
    lastUpdated: 'Dec 19, 12:30 EAT',
    checkpoints: {
      Intake: 'Dec 19, 12:30 EAT',
      'Quality Check': null,
      Packed: null,
      Dispatched: null,
      Delivered: null,
    },
  },
];

const DISPATCHES: DispatchItem[] = [
  {
    dispatchId: 'DSP-2026-411',
    lotId: 'LOT-SG-2026-006',
    driverVehicle: 'Mekonnen Feyisa · Isuzu FSR',
    route: 'Jimma Union → Gelan Processor',
    status: 'In Transit',
    etaOrDelivered: 'ETA 16:30 EAT',
  },
  {
    dispatchId: 'DSP-2026-412',
    lotId: 'LOT-SG-2026-007',
    driverVehicle: 'Tadesse Alemu · SinoTruk',
    route: 'Bishoftu Coop → Addis Refinery',
    status: 'In Transit',
    etaOrDelivered: 'ETA 14:45 EAT',
  },
  {
    dispatchId: 'DSP-2026-410',
    lotId: 'LOT-SG-2026-005',
    driverVehicle: 'Yonas Tsegaye · Volvo FH',
    route: 'Jimma Union → Gelan Processor',
    status: 'Delivered',
    etaOrDelivered: 'Delivered 07:45 EAT',
  },
  {
    dispatchId: 'DSP-2026-409',
    lotId: 'LOT-SG-2026-004',
    driverVehicle: 'Dawit Bekele · Isuzu FSR',
    route: 'Adama Sun Coop → Gelan Processor',
    status: 'Delivered',
    etaOrDelivered: 'Delivered Dec 18, 17:10',
  },
  {
    dispatchId: 'DSP-2026-408',
    lotId: 'LOT-SG-2026-003',
    driverVehicle: 'Kebede Gemechu · Isuzu NPR',
    route: 'Adama Sun Coop → Gelan Processor',
    status: 'Delivered',
    etaOrDelivered: 'Delivered Dec 18, 16:42',
  },
  {
    dispatchId: 'DSP-2026-407',
    lotId: 'LOT-SG-2026-002',
    driverVehicle: 'Tadesse Alemu · SinoTruk',
    route: 'Bishoftu Coop → Gelan Processor',
    status: 'Delivered',
    etaOrDelivered: 'Delivered Dec 17, 16:05',
  },
  {
    dispatchId: 'DSP-2026-406',
    lotId: 'LOT-SG-2026-001',
    driverVehicle: 'Dawit Bekele · Isuzu FSR',
    route: 'Bishoftu Coop → Gelan Processor',
    status: 'Delivered',
    etaOrDelivered: 'Delivered Dec 17, 14:20',
  },
  {
    dispatchId: 'DSP-2026-413',
    lotId: 'LOT-SG-2026-008',
    driverVehicle: 'Unassigned',
    route: 'Adama Sun Coop → Gelan Processor',
    status: 'Scheduled',
    etaOrDelivered: 'Pickup 15:00 EAT',
  },
];

const RECONCILIATION_DATA: ReconciliationRow[] = [
  {
    date: 'Dec 19, 2026',
    range: 'Today',
    lotId: 'LOT-SG-2026-005',
    route: 'Jimma Union → Gelan',
    unitsSentKg: 1320,
    unitsReceivedKg: 1316,
    variance: '-0.3%',
    status: 'Reconciled',
  },
  {
    date: 'Dec 18, 2026',
    range: 'Last 7 Days',
    lotId: 'LOT-SG-2026-004',
    route: 'Adama Coop → Gelan',
    unitsSentKg: 1090,
    unitsReceivedKg: 1085,
    variance: '-0.5%',
    status: 'Reconciled',
  },
  {
    date: 'Dec 18, 2026',
    range: 'Last 7 Days',
    lotId: 'LOT-SG-2026-003',
    route: 'Adama Coop → Gelan',
    unitsSentKg: 1450,
    unitsReceivedKg: 1380,
    variance: '-4.8%',
    status: 'Flagged',
  },
  {
    date: 'Dec 17, 2026',
    range: 'Last 7 Days',
    lotId: 'LOT-SG-2026-002',
    route: 'Bishoftu Coop → Gelan',
    unitsSentKg: 940,
    unitsReceivedKg: 938,
    variance: '-0.2%',
    status: 'Reconciled',
  },
  {
    date: 'Dec 17, 2026',
    range: 'Last 7 Days',
    lotId: 'LOT-SG-2026-001',
    route: 'Bishoftu Coop → Gelan',
    unitsSentKg: 1180,
    unitsReceivedKg: 1175,
    variance: '-0.4%',
    status: 'Reconciled',
  },
];

function ThermalQrSvg({ seed }: { seed: string }) {
  const hash = seed.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const cells: boolean[] = [];
  for (let i = 0; i < 49; i++) {
    cells.push(((hash + i * 17) % 3) !== 0);
  }
  return (
    <svg width="88" height="88" viewBox="0 0 88 88" className="border border-black/15 bg-white p-1">
      <rect x="4" y="4" width="20" height="20" fill="none" stroke="#111" strokeWidth="4" />
      <rect x="10" y="10" width="8" height="8" fill="#111" />
      <rect x="64" y="4" width="20" height="20" fill="none" stroke="#111" strokeWidth="4" />
      <rect x="70" y="10" width="8" height="8" fill="#111" />
      <rect x="4" y="64" width="20" height="20" fill="none" stroke="#111" strokeWidth="4" />
      <rect x="10" y="70" width="8" height="8" fill="#111" />
      {cells.map((on, idx) => {
        const r = Math.floor(idx / 7);
        const c = idx % 7;
        if ((r < 3 && c < 3) || (r < 3 && c > 4) || (r > 4 && c < 3)) return null;
        return on ? (
          <rect key={idx} x={28 + c * 5} y={28 + r * 5} width="4" height="4" fill="#111" />
        ) : null;
      })}
    </svg>
  );
}

function Code128BarcodeSvg({ code }: { code: string }) {
  const positionedBars = code
    .split('')
    .flatMap((ch, idx) => {
      const v = ch.charCodeAt(0) + idx * 7;
      return [
        { w: (v % 3) + 1, gap: ((v + 1) % 2) + 1 },
        { w: ((v + 2) % 2) + 1, gap: (v % 3) + 1 },
      ];
    })
    .reduce<{ x: number; w: number }[]>((acc, bar) => {
      const prev = acc[acc.length - 1];
      const nextX = prev ? prev.x + prev.w + bar.gap : 4;
      if (nextX + bar.w < 236) {
        acc.push({ x: nextX, w: bar.w });
      }
      return acc;
    }, []);

  return (
    <svg width="240" height="44" viewBox="0 0 240 44" className="mx-auto bg-white">
      {positionedBars.map((b, i) => (
        <rect key={i} x={b.x} y="2" width={b.w} height="38" fill="#111111" />
      ))}
    </svg>
  );
}

export default function SunGoldDemoPage() {
  const [activeView, setActiveView] = useState<DemoView>('dashboard');
  const [selectedLot, setSelectedLot] = useState<LotRow | null>(null);

  const [supplyLots, setSupplyLots] = useState<SupplyLot[]>(INITIAL_SUPPLY_LOTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [stageFilter, setStageFilter] = useState<'All' | LotStage>('All');
  const [drawerLotId, setDrawerLotId] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<DateRange>('Last 7 Days');

  const drawerLot = supplyLots.find((l) => l.lotId === drawerLotId) ?? null;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerLotId(null);
        setSelectedLot(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSimulateScan = (lotId: string) => {
    const nowLabel = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const timestamp = `Dec 19, ${nowLabel} EAT`;

    setSupplyLots((prev) =>
      prev.map((lot) => {
        if (lot.lotId !== lotId) return lot;
        const currentIdx = STAGES.indexOf(lot.stage);
        if (currentIdx >= STAGES.length - 1) return lot;
        const nextStage = STAGES[currentIdx + 1];
        return {
          ...lot,
          stage: nextStage,
          lastUpdated: timestamp,
          checkpoints: {
            ...lot.checkpoints,
            [nextStage]: timestamp,
          },
        };
      }),
    );
  };

  const filteredLots = supplyLots.filter((lot) => {
    const matchesStage = stageFilter === 'All' || lot.stage === stageFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      lot.lotId.toLowerCase().includes(q) ||
      lot.product.toLowerCase().includes(q) ||
      lot.originHub.toLowerCase().includes(q);
    return matchesStage && matchesQuery;
  });

  const filteredReconciliation = RECONCILIATION_DATA.filter((row) => {
    if (dateRange === 'Today') return row.range === 'Today';
    if (dateRange === 'Last 7 Days') return row.range === 'Today' || row.range === 'Last 7 Days';
    return true;
  });

  const handleExportCsv = () => {
    const headers = [
      'Date',
      'Lot ID',
      'Hub / Route',
      'Units Sent (kg)',
      'Units Received (kg)',
      'Variance',
      'Status',
    ];
    const rows = filteredReconciliation.map((r) => [
      r.date,
      r.lotId,
      r.route,
      String(r.unitsSentKg),
      String(r.unitsReceivedKg),
      r.variance,
      r.status,
    ]);
    const csvContent = [headers, ...rows]
      .map((line) => line.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sungold-reconciliation-${dateRange.toLowerCase().replace(/\s+/g, '-')}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const activeDispatchesCount = DISPATCHES.filter((d) => d.status === 'In Transit').length;
  const completedDispatchesCount = DISPATCHES.filter((d) => d.status === 'Delivered').length;
  const inTransitUnitsKg = supplyLots
    .filter((l) => l.stage === 'Dispatched')
    .reduce((sum, l) => sum + l.quantityKg, 0);

  return (
    <div className="min-h-screen bg-[#0B0F17] text-white">
      {/* Top Demo Navigation */}
      <nav className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0F17]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'dashboard', label: 'Dashboard' },
                { id: 'inventory', label: 'Inventory & Lots' },
                { id: 'dispatches', label: 'Dispatches & Deliveries' },
                { id: 'reports', label: 'Reports & Reconciliation' },
              ] as { id: DemoView; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveView(item.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                  activeView === item.id
                    ? 'bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-400/35'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <span className="hidden rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300 lg:inline-block">
            RTI International / USDA Food for Progress · Ref: SG-001-2027
          </span>
        </div>
      </nav>

      <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8">
        {/* VIEW 1: MAIN DASHBOARD */}
        {activeView === 'dashboard' && (
          <>
            <header className="border-b border-white/10 pb-6">
              <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                SunGold Supply Visibility &amp; Reconciliation Dashboard
              </h1>
              <p className="mt-1.5 text-sm text-slate-400">
                Illustrative Pilot View — Oromia Sunflower Cluster (842 Farmers · 3 Cooperatives · 1
                Processor)
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-medium text-slate-200">
                {PIPELINE_STEPS.map((step, idx) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="rounded-md bg-cyan-500/15 px-2.5 py-1 text-cyan-300 ring-1 ring-cyan-400/25">
                      {step}
                    </span>
                    {idx < PIPELINE_STEPS.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>
            </header>

            <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {KPIS.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <p className="text-xs font-medium text-slate-400">{kpi.label}</p>
                  <p className={`mt-2 text-2xl font-semibold tracking-tight ${kpi.accent}`}>
                    {kpi.value}
                  </p>
                  <p className="mt-1.5 text-[11px] leading-snug text-slate-400">{kpi.sub}</p>
                </div>
              ))}
            </section>

            <section className="mt-8">
              <h2 className="text-sm font-semibold tracking-wider text-slate-300 uppercase">
                Regional &amp; Cooperative Progress
              </h2>
              <div className="mt-3 grid gap-4 md:grid-cols-3">
                {COOPERATIVES.map((coop) => (
                  <div
                    key={coop.name}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                  >
                    <h3 className="text-sm font-semibold text-white">{coop.name}</h3>
                    <p className="mt-2 text-xs text-slate-300">
                      {coop.farmers} · {coop.area} ·{' '}
                      <span className="text-cyan-400">{coop.forecasted}</span> forecasted ·{' '}
                      <span className="text-emerald-400">{coop.aggregated}</span> aggregated
                    </p>
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">Verification</span>
                        <span className="font-medium text-emerald-300">{coop.verified}</span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-emerald-400"
                          style={{ width: `${coop.pct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8">
              <h2 className="text-sm font-semibold tracking-wider text-slate-300 uppercase">
                Lot-Level Reconciliation &amp; Traceability
              </h2>
              <div className="mt-3 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.03]">
                <table className="w-full min-w-[900px] text-left text-xs">
                  <thead className="border-b border-white/10 bg-white/[0.02] text-slate-400 uppercase">
                    <tr>
                      <th className="px-4 py-3 font-medium">Lot ID &amp; Human-Readable Code</th>
                      <th className="px-4 py-3 font-medium">Cooperative / Kebele</th>
                      <th className="px-4 py-3 font-medium">Forecasted</th>
                      <th className="px-4 py-3 font-medium">Aggregated</th>
                      <th className="px-4 py-3 font-medium">Processor Intake</th>
                      <th className="px-4 py-3 font-medium">Moisture</th>
                      <th className="px-4 py-3 font-medium">Variance</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                      <th className="px-4 py-3 text-right font-medium">Slip</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {LOT_ROWS.map((row) => (
                      <tr key={row.lotId} className="hover:bg-white/[0.02]">
                        <td className="px-4 py-3">
                          <p className="font-semibold text-white">{row.lotId}</p>
                          <p className="font-mono text-[11px] text-slate-400">{row.humanCode}</p>
                        </td>
                        <td className="px-4 py-3 text-slate-300">{row.cooperative}</td>
                        <td className="px-4 py-3 text-slate-300">{row.forecastedKg}</td>
                        <td className="px-4 py-3 text-slate-300">{row.aggregatedKg}</td>
                        <td className="px-4 py-3 text-slate-300">{row.processorIntakeKg}</td>
                        <td className="px-4 py-3 text-slate-300">{row.moisture}</td>
                        <td
                          className={`px-4 py-3 font-medium ${
                            row.status === 'FLAGGED' ? 'text-amber-400' : 'text-slate-300'
                          }`}
                        >
                          {row.variance}
                        </td>
                        <td className="px-4 py-3">
                          {row.status === 'RECONCILED' && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                              RECONCILED
                            </span>
                          )}
                          {row.status === 'FLAGGED' && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
                              <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                              FLAGGED
                            </span>
                          )}
                          {row.status === 'IN TRANSIT' && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-[11px] font-medium text-cyan-300">
                              <Truck className="h-3 w-3" aria-hidden="true" />
                              IN TRANSIT
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => setSelectedLot(row)}
                            className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 p-1.5 text-cyan-300 hover:bg-white/10"
                            aria-label={`Open traceability slip for ${row.lotId}`}
                          >
                            <QrCode className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-8 rounded-2xl border border-amber-500/30 bg-amber-500/[0.06] p-5 sm:p-6">
              <div className="flex items-center gap-2 text-amber-300">
                <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                <h2 className="text-base font-semibold text-white">
                  Non-Destructive Audit Trail — LOT-SG-2026-003 (SG-ADM-26-0003-C)
                </h2>
              </div>
              <p className="mt-1 text-xs text-slate-300">
                Conflicting weights are flagged and preserved in an append-only ledger rather than
                overwritten.
              </p>

              <div className="mt-4 space-y-3 border-l-2 border-amber-400/40 pl-4 text-xs">
                <div>
                  <span className="font-mono text-amber-300">Dec 18, 09:14 EAT</span> —{' '}
                  <strong className="text-white">Cooperative Scale (Adama Sun Coop):</strong>{' '}
                  <span className="text-slate-300">
                    Logged 1,450 kg, moisture 9.1%, bag count 29 sacks.
                  </span>
                </div>
                <div>
                  <span className="font-mono text-amber-300">Dec 18, 16:42 EAT</span> —{' '}
                  <strong className="text-white">
                    Processor Intake Scale (Samanu Oil Processing):
                  </strong>{' '}
                  <span className="text-slate-300">
                    Recorded 1,380 kg (-70 kg / -4.8% variance). Auto-flagged; original record
                    preserved.
                  </span>
                </div>
                <div>
                  <span className="font-mono text-amber-300">Dec 19, 08:20 EAT</span> —{' '}
                  <strong className="text-white">Status:</strong>{' '}
                  <span className="text-amber-200">
                    Pending Joint Verification (Bag moisture shrinkage / transit recount requested).
                  </span>
                </div>
              </div>
            </section>
          </>
        )}

        {/* VIEW 2: INVENTORY & LOTS */}
        {activeView === 'inventory' && (
          <section>
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end">
              <div>
                <h1 className="text-2xl font-semibold text-white">Inventory &amp; Lots</h1>
                <p className="mt-1 text-sm text-slate-400">
                  Click any lot row to inspect its QR traceability timeline and simulate checkpoint
                  scans.
                </p>
              </div>
              <div className="relative w-full sm:w-72">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Lot ID, product, or hub..."
                  className="w-full rounded-full border border-white/15 bg-white/5 py-2 pr-4 pl-9 text-xs text-white placeholder-slate-400 focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {(['All', ...STAGES] as const).map((stage) => (
                <button
                  key={stage}
                  type="button"
                  onClick={() => setStageFilter(stage)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    stageFilter === stage
                      ? 'bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-400/35'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {stage}
                </button>
              ))}
            </div>

            <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.03]">
              <table className="w-full min-w-[760px] text-left text-xs">
                <thead className="border-b border-white/10 bg-white/[0.02] text-slate-400 uppercase">
                  <tr>
                    <th className="px-4 py-3 font-medium">Lot ID</th>
                    <th className="px-4 py-3 font-medium">Item / Product</th>
                    <th className="px-4 py-3 font-medium">Origin Hub</th>
                    <th className="px-4 py-3 font-medium">Quantity</th>
                    <th className="px-4 py-3 font-medium">Current Status</th>
                    <th className="px-4 py-3 font-medium">Last Updated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {filteredLots.map((lot) => (
                    <tr
                      key={lot.lotId}
                      onClick={() => setDrawerLotId(lot.lotId)}
                      className="cursor-pointer transition-colors hover:bg-white/[0.04]"
                    >
                      <td className="px-4 py-3 font-semibold text-cyan-300">{lot.lotId}</td>
                      <td className="px-4 py-3 text-white">{lot.product}</td>
                      <td className="px-4 py-3 text-slate-300">{lot.originHub}</td>
                      <td className="px-4 py-3 text-slate-300">
                        {lot.quantityKg.toLocaleString()} kg
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                            lot.stage === 'Delivered'
                              ? 'bg-emerald-500/15 text-emerald-300'
                              : lot.stage === 'Dispatched'
                                ? 'bg-cyan-500/15 text-cyan-300'
                                : 'border border-white/15 bg-white/5 text-slate-200'
                          }`}
                        >
                          {lot.stage}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-400">{lot.lastUpdated}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* VIEW 3: DISPATCHES & DELIVERIES */}
        {activeView === 'dispatches' && (
          <section>
            <div className="border-b border-white/10 pb-5">
              <h1 className="text-2xl font-semibold text-white">Dispatches &amp; Deliveries</h1>
              <p className="mt-1 text-sm text-slate-400">
                Live fleet movements and delivery checkpoints. Click any dispatch to open its linked
                lot traceability drawer.
              </p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-slate-400">Active Dispatches</p>
                <p className="mt-2 text-2xl font-semibold text-cyan-400">
                  {activeDispatchesCount}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-slate-400">Completed (7d)</p>
                <p className="mt-2 text-2xl font-semibold text-emerald-400">
                  {completedDispatchesCount}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-slate-400">In-Transit Units</p>
                <p className="mt-2 text-2xl font-semibold text-white">
                  {inTransitUnitsKg.toLocaleString()} kg
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-slate-400">On-Time Rate</p>
                <p className="mt-2 text-2xl font-semibold text-emerald-400">94.2%</p>
              </div>
            </div>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.03]">
              <table className="w-full min-w-[760px] text-left text-xs">
                <thead className="border-b border-white/10 bg-white/[0.02] text-slate-400 uppercase">
                  <tr>
                    <th className="px-4 py-3 font-medium">Dispatch ID</th>
                    <th className="px-4 py-3 font-medium">Linked Lot ID</th>
                    <th className="px-4 py-3 font-medium">Driver / Vehicle</th>
                    <th className="px-4 py-3 font-medium">Route</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium">ETA / Delivered Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {DISPATCHES.map((d) => (
                    <tr
                      key={d.dispatchId}
                      onClick={() => setDrawerLotId(d.lotId)}
                      className="cursor-pointer transition-colors hover:bg-white/[0.04]"
                    >
                      <td className="px-4 py-3 font-semibold text-white">{d.dispatchId}</td>
                      <td className="px-4 py-3 font-medium text-cyan-300">{d.lotId}</td>
                      <td className="px-4 py-3 text-slate-300">{d.driverVehicle}</td>
                      <td className="px-4 py-3 text-slate-300">{d.route}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                            d.status === 'Delivered'
                              ? 'bg-emerald-500/15 text-emerald-300'
                              : d.status === 'In Transit'
                                ? 'bg-cyan-500/15 text-cyan-300'
                                : 'bg-white/10 text-slate-300'
                          }`}
                        >
                          {d.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-400">{d.etaOrDelivered}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* VIEW 4: REPORTS & RECONCILIATION */}
        {activeView === 'reports' && (
          <section>
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end">
              <div>
                <h1 className="text-2xl font-semibold text-white">Reports &amp; Reconciliation</h1>
                <p className="mt-1 text-sm text-slate-400">
                  Filter by date range and export reconciled intake records as CSV.
                </p>
              </div>
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-2 rounded-full bg-[#F4F2ED] px-4 py-2 text-xs font-medium text-[#0B0F17] transition-colors hover:bg-white"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Export CSV</span>
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {(['Today', 'Last 7 Days', 'Last 30 Days'] as DateRange[]).map((range) => (
                <button
                  key={range}
                  type="button"
                  onClick={() => setDateRange(range)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    dateRange === range
                      ? 'bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-400/35'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>

            <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.03]">
              <table className="w-full min-w-[760px] text-left text-xs">
                <thead className="border-b border-white/10 bg-white/[0.02] text-slate-400 uppercase">
                  <tr>
                    <th className="px-4 py-3 font-medium">Date</th>
                    <th className="px-4 py-3 font-medium">Lot ID</th>
                    <th className="px-4 py-3 font-medium">Hub / Route</th>
                    <th className="px-4 py-3 font-medium">Units Sent</th>
                    <th className="px-4 py-3 font-medium">Units Received</th>
                    <th className="px-4 py-3 font-medium">Variance</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {filteredReconciliation.map((row) => (
                    <tr key={row.lotId} className="hover:bg-white/[0.02]">
                      <td className="px-4 py-3 text-slate-300">{row.date}</td>
                      <td className="px-4 py-3 font-semibold text-white">{row.lotId}</td>
                      <td className="px-4 py-3 text-slate-300">{row.route}</td>
                      <td className="px-4 py-3 text-slate-300">
                        {row.unitsSentKg.toLocaleString()} kg
                      </td>
                      <td className="px-4 py-3 text-slate-300">
                        {row.unitsReceivedKg.toLocaleString()} kg
                      </td>
                      <td
                        className={`px-4 py-3 font-medium ${
                          row.status === 'Flagged' ? 'text-amber-400' : 'text-slate-300'
                        }`}
                      >
                        {row.variance}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                            row.status === 'Reconciled'
                              ? 'bg-emerald-500/15 text-emerald-300'
                              : 'bg-amber-500/15 text-amber-300'
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-400">
          Illustrative prototype built by Apex (Apex Ventures Delivery PLC) ·{' '}
          <Link to="/" className="text-cyan-400 hover:text-cyan-300">
            View Company Portfolio →
          </Link>
        </footer>
      </div>

      {/* Lot Traceability Slide-Over Drawer */}
      {drawerLot && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
          onClick={() => setDrawerLotId(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Traceability drawer for ${drawerLot.lotId}`}
        >
          <div
            className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-white/15 bg-[#0B0F17] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-start justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
                    Lot Traceability
                  </p>
                  <h2 className="mt-1 text-lg font-semibold text-white">{drawerLot.lotId}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerLotId(null)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                  aria-label="Close drawer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <ThermalQrSvg seed={drawerLot.lotId} />
                <div className="space-y-1 text-xs">
                  <p className="font-semibold text-white">{drawerLot.product}</p>
                  <p className="text-slate-300">
                    Quantity: {drawerLot.quantityKg.toLocaleString()} kg
                  </p>
                  <p className="text-slate-400">{drawerLot.driverVehicle}</p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-xs">
                <p className="text-slate-400">Route</p>
                <p className="mt-1 font-medium text-white">
                  {drawerLot.originHub} → {drawerLot.destination}
                </p>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Checkpoint Timeline
                </p>
                <ol className="mt-3 space-y-4 border-l-2 border-white/15 pl-4">
                  {STAGES.map((stage) => {
                    const time = drawerLot.checkpoints[stage];
                    const done = Boolean(time);
                    return (
                      <li key={stage} className="relative">
                        <span
                          className={`absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full ${
                            done ? 'bg-emerald-400' : 'bg-slate-600'
                          }`}
                        />
                        <p className={`text-xs font-medium ${done ? 'text-white' : 'text-slate-500'}`}>
                          {STAGE_LABELS[stage]}
                        </p>
                        <p className="text-[11px] text-slate-400">{time ?? 'Pending'}</p>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                disabled={drawerLot.stage === 'Delivered'}
                onClick={() => handleSimulateScan(drawerLot.lotId)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#F4F2ED] px-4 py-2.5 text-xs font-medium text-[#0B0F17] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ScanLine className="h-4 w-4" aria-hidden="true" />
                <span>{drawerLot.stage === 'Delivered' ? 'Completed' : 'Simulate Scan'}</span>
              </button>
              <button
                type="button"
                onClick={() => setDrawerLotId(null)}
                className="rounded-full border border-white/20 px-4 py-2.5 text-xs font-medium text-white hover:bg-white/10"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lot Traceability Slip Modal (Thermal Warehouse Label) */}
      {selectedLot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedLot(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Traceability slip for ${selectedLot.lotId}`}
        >
          <div
            className="w-full max-w-sm rounded-xl bg-white p-5 text-[#111111] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-dashed border-black/25 pb-3">
              <div>
                <p className="text-[10px] font-bold tracking-widest uppercase">
                  SunGold Traceability Slip
                </p>
                <p className="text-sm font-bold">{selectedLot.lotId}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLot(null)}
                className="rounded p-1 text-black/60 hover:bg-black/10 hover:text-black"
                aria-label="Close slip"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <ThermalQrSvg seed={selectedLot.lotId} />
              <div className="space-y-1 text-xs">
                <p>
                  <span className="font-semibold">Origin:</span> {selectedLot.cooperative}
                </p>
                <p>
                  <span className="font-semibold">Aggregated:</span> {selectedLot.aggregatedKg}
                </p>
                <p>
                  <span className="font-semibold">Moisture:</span> {selectedLot.moisture}
                </p>
                <p className="text-[11px] text-black/70">{selectedLot.timestamp}</p>
              </div>
            </div>

            <div className="mt-4 border-t border-dashed border-black/25 pt-3 text-center">
              <Code128BarcodeSvg code={selectedLot.lotId} />
              <p className="mt-1 font-mono text-xs font-bold tracking-wider">
                {selectedLot.humanCode}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
