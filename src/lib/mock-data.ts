// Centralized mock data for the admin portal. Replace with real API later.

export const STATIONS = [
  "Addis Ababa",
  "Indode",
  "Bishoftu",
  "Adama",
  "Mojo",
  "Awash",
  "Mieso",
  "Dire Dawa",
  "Aysha",
  "Ali Sabieh",
  "Djibouti",
];

export const ROUTES = [
  { id: "R-AA-DJ", name: "Addis Ababa → Djibouti", distance: 752, duration: "11h 30m" },
  { id: "R-AA-DD", name: "Addis Ababa → Dire Dawa", distance: 552, duration: "8h 15m" },
  { id: "R-AA-AW", name: "Addis Ababa → Awash", distance: 225, duration: "3h 45m" },
  { id: "R-DD-DJ", name: "Dire Dawa → Djibouti", distance: 200, duration: "3h 10m" },
  { id: "R-AA-AD", name: "Addis Ababa → Adama", distance: 99, duration: "1h 30m" },
];

export const TRAINS = [
  {
    id: "T-101",
    name: "EDR Express 101",
    route: "R-AA-DJ",
    capacity: 420,
    status: "in_transit",
    occupancy: 87,
    delayMin: 0,
  },
  {
    id: "T-102",
    name: "EDR Express 102",
    route: "R-AA-DJ",
    capacity: 420,
    status: "boarding",
    occupancy: 64,
    delayMin: 0,
  },
  {
    id: "T-203",
    name: "Awash Local 203",
    route: "R-AA-AW",
    capacity: 280,
    status: "in_transit",
    occupancy: 72,
    delayMin: 12,
  },
  {
    id: "T-305",
    name: "Adama Shuttle 305",
    route: "R-AA-AD",
    capacity: 180,
    status: "scheduled",
    occupancy: 41,
    delayMin: 0,
  },
  {
    id: "T-410",
    name: "Cargo Mixed 410",
    route: "R-DD-DJ",
    capacity: 320,
    status: "delayed",
    occupancy: 53,
    delayMin: 45,
  },
  {
    id: "T-501",
    name: "EDR Express 501",
    route: "R-AA-DD",
    capacity: 420,
    status: "scheduled",
    occupancy: 0,
    delayMin: 0,
  },
];

export const BOOKINGS = Array.from({ length: 24 }, (_, i) => {
  const channels = ["Online", "Counter", "Agent", "Mobile"];
  const classes = ["First", "Business", "Economy"];
  const statuses = ["confirmed", "pending", "cancelled", "boarded"];
  const id = `BK-${String(48210 + i).padStart(6, "0")}`;
  return {
    id,
    pnr: `EDR${String(100000 + i * 37).slice(-6)}`,
    passenger: [
      "Hana Tesfaye",
      "Bekele Mola",
      "Selam Girma",
      "Daniel Aklilu",
      "Liya Haile",
      "Yonas Kebede",
      "Meron Abebe",
      "Tariku Bedada",
    ][i % 8],
    route: ROUTES[i % ROUTES.length].name,
    train: TRAINS[i % TRAINS.length].id,
    departure: `2026-05-${String(16 + (i % 10)).padStart(2, "0")} ${String(6 + (i % 14)).padStart(2, "0")}:30`,
    class: classes[i % classes.length],
    channel: channels[i % channels.length],
    amount: 420 + ((i * 137) % 3200),
    status: statuses[i % statuses.length],
  };
});

export const PASSENGERS = Array.from({ length: 20 }, (_, i) => ({
  id: `P-${String(10001 + i).padStart(6, "0")}`,
  name: [
    "Hana Tesfaye",
    "Bekele Mola",
    "Selam Girma",
    "Daniel Aklilu",
    "Liya Haile",
    "Yonas Kebede",
    "Meron Abebe",
    "Tariku Bedada",
    "Almaz Worku",
    "Sara Demeke",
  ][i % 10],
  email: `passenger${i + 1}@example.com`,
  phone: `+251 9${String(10000000 + i * 7919).slice(-8)}`,
  loyalty: ["Bronze", "Silver", "Gold", "Platinum"][i % 4],
  totalTrips: 3 + ((i * 7) % 80),
  totalSpent: 1200 + ((i * 911) % 45000),
  kyc: i % 5 === 0 ? "pending" : "verified",
  joined: `2024-${String(1 + (i % 12)).padStart(2, "0")}-15`,
}));

export const REVENUE_7D = [
  { date: "Mon", online: 720_000, counter: 410_000, agent: 180_000 },
  { date: "Tue", online: 810_000, counter: 460_000, agent: 220_000 },
  { date: "Wed", online: 690_000, counter: 380_000, agent: 195_000 },
  { date: "Thu", online: 920_000, counter: 510_000, agent: 240_000 },
  { date: "Fri", online: 1_100_000, counter: 620_000, agent: 310_000 },
  { date: "Sat", online: 1_240_000, counter: 690_000, agent: 340_000 },
  { date: "Sun", online: 980_000, counter: 620_000, agent: 240_000 },
];

export const REVENUE_30D = Array.from({ length: 30 }, (_, i) => ({
  date: `D${i + 1}`,
  revenue: 1_400_000 + Math.round(Math.sin(i / 3) * 350_000) + i * 12_000,
}));

export const OCCUPANCY_BY_ROUTE = ROUTES.map((r, i) => ({
  route: r.id,
  occupancy: 55 + ((i * 13) % 40),
}));

export const TRANSACTIONS = Array.from({ length: 16 }, (_, i) => ({
  id: `TX-${String(99100 + i).padStart(6, "0")}`,
  type: ["payment", "refund", "settlement", "payment", "payment"][i % 5],
  channel: ["Telebirr", "M-Pesa", "Visa", "MasterCard", "Cash"][i % 5],
  amount: (i % 5 === 1 ? -1 : 1) * (420 + ((i * 211) % 4800)),
  bookingId: `BK-${String(48210 + i).padStart(6, "0")}`,
  status: ["settled", "pending", "failed", "settled"][i % 4],
  ts: `2026-05-16 ${String(6 + (i % 16)).padStart(2, "0")}:${String((i * 7) % 60).padStart(2, "0")}`,
}));

export const REFUND_QUEUE = Array.from({ length: 8 }, (_, i) => ({
  id: `RF-${String(2401 + i).padStart(5, "0")}`,
  bookingId: `BK-${String(48100 + i * 3).padStart(6, "0")}`,
  passenger: PASSENGERS[i % PASSENGERS.length].name,
  amount: 480 + ((i * 173) % 2400),
  reason: ["Cancelled by passenger", "Train delayed >2h", "Double booking", "Service disruption"][
    i % 4
  ],
  requested: `2026-05-${String(10 + i).padStart(2, "0")}`,
  status: ["pending_review", "approved", "rejected", "pending_review"][i % 4],
}));

export const INCIDENTS = [
  {
    id: "INC-2041",
    severity: "high",
    title: "Signal failure at Awash station",
    station: "Awash",
    opened: "08:42",
    status: "investigating",
  },
  {
    id: "INC-2042",
    severity: "medium",
    title: "Crowding at platform 2, Addis Ababa",
    station: "Addis Ababa",
    opened: "09:15",
    status: "mitigating",
  },
  {
    id: "INC-2043",
    severity: "low",
    title: "AC malfunction, coach 3 on T-203",
    station: "—",
    opened: "09:48",
    status: "open",
  },
  {
    id: "INC-2044",
    severity: "high",
    title: "Unauthorized track access reported",
    station: "Mieso",
    opened: "10:12",
    status: "investigating",
  },
  {
    id: "INC-2045",
    severity: "low",
    title: "Delayed cleaning crew",
    station: "Dire Dawa",
    opened: "10:30",
    status: "resolved",
  },
];

export const CRM_TICKETS = Array.from({ length: 12 }, (_, i) => ({
  id: `CS-${String(78010 + i).padStart(5, "0")}`,
  subject: [
    "Refund not received",
    "Lost luggage",
    "Seat reassignment",
    "Schedule change",
    "Loyalty points missing",
    "Complaint about staff",
  ][i % 6],
  passenger: PASSENGERS[i % PASSENGERS.length].name,
  priority: ["low", "medium", "high", "urgent"][i % 4],
  status: ["open", "pending", "resolved", "open"][i % 4],
  sla: ["12h", "24h", "4h", "1h"][i % 4],
  agent: ["Liya Haile", "Tariku Bedada", "—", "Meron Abebe"][i % 4],
  created: `2026-05-${String(10 + (i % 7)).padStart(2, "0")}`,
}));

export const AUDIT_LOG = Array.from({ length: 18 }, (_, i) => ({
  id: `AUD-${String(900100 + i).padStart(7, "0")}`,
  ts: `2026-05-16 ${String(6 + (i % 16)).padStart(2, "0")}:${String((i * 11) % 60).padStart(2, "0")}:${String((i * 13) % 60).padStart(2, "0")}`,
  actor: ["admin", "finance", "agent", "ops", "security"][i % 5],
  action: [
    "LOGIN",
    "REFUND_APPROVE",
    "BOOKING_CREATE",
    "SCHEDULE_EDIT",
    "USER_UPDATE",
    "PERMISSION_GRANT",
  ][i % 6],
  target: ["session/abc", `BK-${String(48210 + i).padStart(6, "0")}`, "user:u3", "train:T-101"][
    i % 4
  ],
  ip: `10.0.${i % 20}.${(i * 7) % 250}`,
  result: i % 11 === 0 ? "failure" : "success",
}));

export const USERS = [
  {
    id: "u1",
    name: "System Admin",
    email: "admin@ipms.local",
    roles: ["super_admin"],
    dept: "IT",
    status: "active",
    lastLogin: "2026-05-16 09:12",
  },
  {
    id: "u2",
    name: "Hana Tesfaye",
    email: "finance@ipms.local",
    roles: ["finance_officer"],
    dept: "Finance",
    status: "active",
    lastLogin: "2026-05-16 08:40",
  },
  {
    id: "u3",
    name: "Bekele Mola",
    email: "agent@ipms.local",
    roles: ["ticketing_agent"],
    dept: "Sales",
    status: "active",
    lastLogin: "2026-05-16 09:50",
  },
  {
    id: "u4",
    name: "Selam Girma",
    email: "ops@ipms.local",
    roles: ["station_operator"],
    dept: "Operations",
    status: "active",
    lastLogin: "2026-05-16 06:15",
  },
  {
    id: "u5",
    name: "Daniel Aklilu",
    email: "schedule@ipms.local",
    roles: ["scheduling_officer"],
    dept: "Operations",
    status: "active",
    lastLogin: "2026-05-15 22:01",
  },
  {
    id: "u6",
    name: "Liya Haile",
    email: "support@ipms.local",
    roles: ["customer_support"],
    dept: "CRM",
    status: "active",
    lastLogin: "2026-05-16 09:33",
  },
  {
    id: "u7",
    name: "Yonas Kebede",
    email: "marketing@ipms.local",
    roles: ["marketing_officer"],
    dept: "Marketing",
    status: "inactive",
    lastLogin: "2026-05-10 14:21",
  },
  {
    id: "u8",
    name: "Meron Abebe",
    email: "content@ipms.local",
    roles: ["content_manager"],
    dept: "Communications",
    status: "active",
    lastLogin: "2026-05-16 07:45",
  },
  {
    id: "u9",
    name: "Tariku Bedada",
    email: "security@ipms.local",
    roles: ["security_officer"],
    dept: "Security",
    status: "active",
    lastLogin: "2026-05-16 08:00",
  },
  {
    id: "u10",
    name: "Almaz Worku",
    email: "exec@ipms.local",
    roles: ["executive"],
    dept: "Executive",
    status: "active",
    lastLogin: "2026-05-15 18:42",
  },
];

export const CMS_PAGES = [
  {
    id: "PG-001",
    title: "Homepage Banner — May Promotion",
    type: "banner",
    status: "published",
    author: "Meron Abebe",
    updated: "2026-05-15",
  },
  {
    id: "PG-002",
    title: "Travel Advisory: Awash Maintenance",
    type: "advisory",
    status: "published",
    author: "Meron Abebe",
    updated: "2026-05-14",
  },
  {
    id: "PG-003",
    title: "FAQ — Refund Policy v2",
    type: "faq",
    status: "draft",
    author: "Liya Haile",
    updated: "2026-05-13",
  },
  {
    id: "PG-004",
    title: "Terms & Conditions 2026",
    type: "legal",
    status: "review",
    author: "Tariku Bedada",
    updated: "2026-05-12",
  },
  {
    id: "PG-005",
    title: "Ramadan Schedule Notice",
    type: "advisory",
    status: "scheduled",
    author: "Meron Abebe",
    updated: "2026-05-10",
  },
  {
    id: "PG-006",
    title: "About Ethio-Djibouti Railway",
    type: "page",
    status: "published",
    author: "Meron Abebe",
    updated: "2026-04-28",
  },
];

export const LOYALTY_TIERS = [
  { tier: "Bronze", members: 18420, minTrips: 0, multiplier: 1, color: "var(--chart-3)" },
  {
    tier: "Silver",
    members: 6210,
    minTrips: 10,
    multiplier: 1.25,
    color: "var(--muted-foreground)",
  },
  { tier: "Gold", members: 1842, minTrips: 30, multiplier: 1.5, color: "var(--warning)" },
  { tier: "Platinum", members: 412, minTrips: 75, multiplier: 2, color: "var(--info)" },
];

export const CAMPAIGNS = [
  {
    id: "CMP-01",
    name: "May Weekend Saver",
    channel: "Email + SMS",
    reach: 24310,
    ctr: 6.2,
    status: "active",
  },
  {
    id: "CMP-02",
    name: "Loyalty Double Points",
    channel: "App Push",
    reach: 12010,
    ctr: 11.4,
    status: "active",
  },
  {
    id: "CMP-03",
    name: "Corporate Quarterly Offer",
    channel: "Email",
    reach: 820,
    ctr: 18.1,
    status: "completed",
  },
  {
    id: "CMP-04",
    name: "Student Discount Pilot",
    channel: "Social",
    reach: 5400,
    ctr: 4.3,
    status: "draft",
  },
];

export const SECURITY_SESSIONS = Array.from({ length: 10 }, (_, i) => ({
  id: `SES-${1000 + i}`,
  user: USERS[i % USERS.length].email,
  ip: `10.0.${i}.${(i * 11) % 250}`,
  device: ["Chrome / macOS", "Safari / iOS", "Edge / Windows", "Firefox / Linux"][i % 4],
  location: ["Addis Ababa", "Dire Dawa", "Djibouti", "Adama"][i % 4],
  started: `2026-05-16 0${(i % 9) + 1}:${String((i * 7) % 60).padStart(2, "0")}`,
  risk: ["low", "low", "medium", "high"][i % 4],
}));

export const BOARDING_QUEUES = [
  {
    station: "Addis Ababa",
    platform: "P1",
    train: "T-102",
    waiting: 184,
    capacity: 220,
    eta: "06:30",
  },
  {
    station: "Addis Ababa",
    platform: "P3",
    train: "T-305",
    waiting: 88,
    capacity: 180,
    eta: "07:15",
  },
  { station: "Adama", platform: "P1", train: "T-203", waiting: 142, capacity: 280, eta: "08:00" },
  { station: "Awash", platform: "P2", train: "T-101", waiting: 64, capacity: 420, eta: "10:45" },
  {
    station: "Dire Dawa",
    platform: "P1",
    train: "T-410",
    waiting: 220,
    capacity: 320,
    eta: "11:30",
  },
  { station: "Djibouti", platform: "P1", train: "T-101", waiting: 18, capacity: 420, eta: "18:00" },
];
