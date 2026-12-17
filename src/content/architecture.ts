// Data for the interactive architecture diagrams. Coordinates are on a 1000 × 560 canvas.
// Each flow is an ordered list of steps; a step lights an edge (from → to) and explains what happens there.

export type NodeKind = 'client' | 'service' | 'data' | 'external' | 'off';
export type ArchNode = { id: string; label: string; sub: string; x: number; y: number; kind: NodeKind; detail: string;
  /** Position on the 520×1000 phone canvas. */
  v: [number, number] };
export type ArchStep = { from: string; to: string; text: string };
export type ArchFlow = { id: string; title: string; steps: ArchStep[] };
export type ArchSystem = { slug: string; name: string; thesis: string; nodes: ArchNode[]; flows: ArchFlow[] };

export const systems: ArchSystem[] = [
  {
    slug: 'nyayika',
    name: 'Nyayika',
    thesis: 'One API, two apps, and a rule: a client can never see what was not meant for them.',
    nodes: [
      { id: 'adv', label: 'Nyayika', sub: 'Advocate app · Flutter', x: 110, y: 150, kind: 'client', v: [136, 100], detail: 'Advocates and staff: clients, cases, hearings, calendar, documents, drafting, payments, messages. Web and Android from one Flutter codebase.' },
      { id: 'cli', label: 'Nyayika Client', sub: 'Client app · Flutter', x: 110, y: 410, kind: 'client', v: [384, 100], detail: 'The represented person: case status, hearing dates, document requests, invoices, messages. A separate build and origin.' },
      { id: 'api', label: 'API', sub: 'NestJS · session guard', x: 450, y: 280, kind: 'service', v: [260, 330], detail: '15-minute access tokens bound to a login session and re-checked on every request. Role guards plus firm, advocate and own-record scoping. A firm account is refused in the client app, and the reverse.' },
      { id: 'ingest', label: 'Document intake', sub: 'sniff · classify · seal', x: 720, y: 140, kind: 'service', v: [136, 560], detail: 'One path for every file: content sniffing (the extension must match), size limits, classification from the text, per-client duplicate detection, then AES-256-GCM sealing.' },
      { id: 'events', label: '/events', sub: 'long-poll · cursor', x: 450, y: 470, kind: 'service', v: [384, 560], detail: 'Long-polling over the persisted notification table with a (createdAt, id) cursor: no missed or duplicated events after a reconnect, and safe across multiple API instances.' },
      { id: 'db', label: 'PostgreSQL', sub: 'records + sealed files', x: 890, y: 330, kind: 'data', v: [136, 790], detail: 'Prisma with forward-only migrations. Document versions live in the database, encrypted, so there is one thing to back up. Every view and download is an audited event.' },
      { id: 'pay', label: 'Razorpay', sub: 'built · not yet live', x: 720, y: 480, kind: 'off', v: [384, 790], detail: 'Payment links with HMAC-verified, de-duplicated webhooks and row-level locks against double capture. Built and tested against a mock gateway; live keys are not configured yet.' },
    ],
    flows: [
      {
        id: 'upload',
        title: 'A client sends a requested document',
        steps: [
          { from: 'cli', to: 'api', text: 'The upload arrives with a session-bound token. The API confirms the token’s session is still live and that this client owns the request.' },
          { from: 'api', to: 'ingest', text: 'The intake sniffs the real file type, rejects macro Word files and active PDFs, and classifies the document from its text.' },
          { from: 'ingest', to: 'db', text: 'The file is sealed with AES-256-GCM and stored as a new version, so a correction never overwrites the original.' },
          { from: 'api', to: 'events', text: 'A notification row is written in the same flow. That row is the event; nothing lives only in memory.' },
          { from: 'events', to: 'adv', text: 'The advocate’s open review queue receives it on the next long-poll tick, without a refresh.' },
        ],
      },
      {
        id: 'update',
        title: 'An advocate publishes a case update',
        steps: [
          { from: 'adv', to: 'api', text: 'The update is tagged by kind: client-visible updates are separate from internal notes and AI suggestions.' },
          { from: 'api', to: 'db', text: 'Stored with the case. Internal remarks and hearing notes are stripped from every client-facing response.' },
          { from: 'api', to: 'events', text: 'A notification for the client is persisted with a deep-link reference to the case.' },
          { from: 'events', to: 'cli', text: 'The client’s home screen updates live; tapping the notification opens that case.' },
        ],
      },
      {
        id: 'pay',
        title: 'A client pays an invoice',
        steps: [
          { from: 'cli', to: 'api', text: 'Pay creates (or reuses) a single open payment link for the invoice, under a row lock.' },
          { from: 'api', to: 'pay', text: 'The gateway hosts the payment. The app never handles card or UPI credentials.' },
          { from: 'pay', to: 'api', text: 'Success is accepted only from a signed webhook (HMAC over the raw body), de-duplicated by event id, amount cross-checked.' },
          { from: 'api', to: 'db', text: 'Capture is applied exactly once; a receipt PDF is generated and both sides are notified.' },
        ],
      },
    ],
  },
  {
    slug: 'aaspaas',
    name: 'AasPaas',
    thesis: 'Two apps, one shelf. The stock count is the contract between them.',
    nodes: [
      { id: 'cust', label: 'Customer app', sub: 'React Native · Expo', x: 110, y: 150, kind: 'client', v: [136, 100], detail: 'Find dukaans nearby, browse live stock, order for pickup, scan a counter QR and pay, keep receipts.' },
      { id: 'shop', label: 'Shopkeeper app', sub: 'React Native · Expo', x: 110, y: 410, kind: 'client', v: [384, 100], detail: 'Run the counter: incoming orders, barcode stock-in, expiry and shortfall alerts, dynamic QR, cash entries and the khata (credit ledger).' },
      { id: 'api', label: 'API /api/v1', sub: 'Express · TypeScript · Zod', x: 440, y: 280, kind: 'service', v: [260, 330], detail: 'Validated routes for auth, shops, inventory, orders, payments, expenses, notifications and recommendations. Phone sign-in with one-time codes and refreshable sessions.' },
      { id: 'inv', label: 'Inventory', sub: 'reserve · decrement', x: 700, y: 130, kind: 'service', v: [136, 560], detail: 'Stock is reserved when an order is placed and finalised at pickup, so two customers cannot buy the last unit. Movements, shortfalls and expiring stock are tracked.' },
      { id: 'orders', label: 'Orders', sub: 'five enforced states', x: 700, y: 430, kind: 'service', v: [384, 560], detail: 'Requested, accepted, preparing, ready, collected. The server enforces which transitions are legal and versions each status change, and every order carries a pickup code checked at hand-over.' },
      { id: 'db', label: 'MongoDB', sub: 'shops · stock · ledgers', x: 900, y: 280, kind: 'data', v: [384, 790], detail: 'Shops with geolocation for nearby search, products, orders, payment transactions, webhook event logs, return claims and expenses.' },
      { id: 'rzp', label: 'Razorpay', sub: 'UPI QR · webhooks', x: 440, y: 500, kind: 'external', v: [136, 790], detail: 'Dynamic counter QR codes and verified payment confirmation. Webhook events are logged before they change anything.' },
    ],
    flows: [
      {
        id: 'pickup',
        title: 'Order for pickup',
        steps: [
          { from: 'cust', to: 'api', text: 'The customer orders from a nearby dukaan’s live shelf.' },
          { from: 'api', to: 'inv', text: 'Stock is reserved against the order, so the same last unit cannot be sold twice.' },
          { from: 'inv', to: 'db', text: 'The reservation and the order are written together.' },
          { from: 'api', to: 'orders', text: 'The order enters the queue; the shopkeeper accepts it and picks a slot.' },
          { from: 'orders', to: 'shop', text: 'The counter prepares it and marks it ready; at hand-over the pickup code is checked and the order is collected.' },
        ],
      },
      {
        id: 'counter',
        title: 'Scan & pay at the counter',
        steps: [
          { from: 'shop', to: 'api', text: 'The shopkeeper raises a bill; the app shows a dynamic QR for that amount.' },
          { from: 'api', to: 'rzp', text: 'The QR is created with the payment provider, so the money goes straight to the shop’s account.' },
          { from: 'cust', to: 'api', text: 'The customer scans it in-app; the API resolves the QR to the shop and amount before payment.' },
          { from: 'rzp', to: 'api', text: 'Payment confirmation arrives as a webhook, is logged, verified, then applied.' },
          { from: 'api', to: 'shop', text: 'The counter gets the confirmation and the sale lands in the day’s cash/UPI split.' },
        ],
      },
    ],
  },
  {
    slug: 'nagarvaani',
    name: 'NagarVaani',
    thesis: 'Every grievance has an owner, a clock and a trail.',
    nodes: [
      { id: 'cit', label: 'Citizen portal', sub: 'React · documents', x: 110, y: 140, kind: 'client', v: [136, 100], detail: 'Register, file a grievance, follow its timeline, keep documents, discover schemes matched to the profile.' },
      { id: 'wa', label: 'WhatsApp bot', sub: 'FastAPI · intent model', x: 110, y: 420, kind: 'client', v: [384, 100], detail: 'A webhook service: a fine-tuned transformer classifies the message intent (keyword fallback if the model is unavailable) and routes it to complaint filing or scheme lookup.' },
      { id: 'api', label: 'API', sub: 'Express · JWT · helmet', x: 440, y: 280, kind: 'service', v: [260, 330], detail: 'Auth, citizen profiles, complaints with a timeline, documents, scheme matching and milestones.' },
      { id: 'db', label: 'Supabase', sub: 'PostgreSQL', x: 760, y: 140, kind: 'data', v: [136, 560], detail: 'Users, admins, complaints, complaint timelines, documents, schemes, notifications and district statistics views.' },
      { id: 'dash', label: 'Dashboards', sub: 'state · district · dept', x: 760, y: 420, kind: 'client', v: [260, 790], detail: 'Role-based views: SLA countdowns, pendency, district rankings, a knowledge graph from office to ward to officer to complaint, and rule-based suggestions.' },
      { id: 'sig', label: 'Signaling', sub: 'Socket.IO', x: 440, y: 500, kind: 'service', v: [384, 560], detail: 'Relays call set-up messages (offer, answer, ICE) between officials. Audio and video never pass through the server.' },
    ],
    flows: [
      {
        id: 'grievance',
        title: 'A citizen files a grievance',
        steps: [
          { from: 'cit', to: 'api', text: 'The complaint is filed by a signed-in citizen, with category, ward and attachments.' },
          { from: 'wa', to: 'api', text: 'Or it arrives over WhatsApp: the intent model recognises a complaint and the bot collects the details.' },
          { from: 'api', to: 'db', text: 'Stored with a timeline entry. Every later status change appends to that trail.' },
          { from: 'db', to: 'dash', text: 'It lands in the district queue with an SLA clock; breaches surface on the executive view.' },
        ],
      },
      {
        id: 'call',
        title: 'One official calls another',
        steps: [
          { from: 'dash', to: 'sig', text: 'Each dashboard registers its role with the signaling server when it opens.' },
          { from: 'sig', to: 'dash', text: 'A call request, the WebRTC offer and answer, and ICE candidates are relayed as small JSON messages.' },
          { from: 'dash', to: 'dash', text: 'Media then flows peer-to-peer between the two browsers.' },
        ],
      },
    ],
  },
];
