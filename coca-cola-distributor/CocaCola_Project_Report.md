A PRELIMINARY MINI PROJECT REPORT ON
“Smart B2B Coca-Cola Wholesale Distributor Platform”

SUBMITTED TOWARDS THE PARTIAL FULFILLMENT OF THE REQUIREMENTS OF
BACHELOR OF TECHNOLOGY (Third Year B. Tech.)
Academic Year: 2025-26

By:
<Name of students in group with PRN>

Under The Guidance of
<Prof. Name>

DEPARTMENT OF COMPUTER ENGINEERING, PIMPRI CHINCHWAD COLLEGE OF ENGINEERING

---

# Abstract

The fast-moving consumer goods (FMCG) and wholesale beverage distribution industry constitutes a massive, continuously growing sector within the global economy. As supply chain digitization has rapidly accelerated, large-scale distributors—such as regional fulfillment centers managing highly sought-after Coca-Cola inventory—often struggle significantly with maintaining operational efficiency when interfacing directly with independent retailers. This inefficiency is primarily due to a systemic, prolonged reliance on outdated manual booking systems, rudimentary static spreadsheet workflows, and fragmented communication channels like email and phone orders. These traditional methods invariably lead to delayed shipments, frequent stockout errors, extremely poor retailer communication, a profound lack of centralized managerial oversight, and ultimately, an unsatisfactory supply chain flow that damages the distributor's profitability. 

The project proposed and implemented herein, the "Smart B2B Coca-Cola Wholesale Distributor Platform," offers a comprehensive, modern, cloud-native web application designed specifically to solve these fundamental operational bottlenecks. Utilizing the MERN Stack, a reactive file-watching mechanism for CSV inventory syncing, and real-time business charting analytics, this framework completely automates the distributor-to-retailer sales pipeline.

---

# 1. Introduction

## 1.1 Problem Statement
The wholesale beverage industry, particularly legacy distribution centers supplying mid-scale supermarkets, convenience stores, and local retailers, faces significant operational challenges due to the lack of a centralized, consumer-grade digital B2B e-commerce system. Most small to mid-scale distributors still rely on significantly outdated methodologies such as periodic PDF catalog emails, handwritten ledgers, telephone orders, and desynchronized static Excel sheets.

These outdated practices lead to several major issues. One of the most critical problems is massive discrepancies in inventory tracking; a retailer may call and order cases that are entirely out of stock, leading to backorders and friction. Additionally, manual record-keeping lacks real-time synchronization, making it impossible for administrators at the warehouse to quickly filter dispatch-ready shipments. 

Another key problem is inefficient communication. Retailers must wait for hours—sometimes days—for manual confirmation, introducing severe logistical delays. Furthermore, wholesale businesses lack integrated analytical dashboards needed to visually parse revenue flows or monitor overall retailer activity efficiently.

Thus, the absence of an integrated, highly-dynamic digital interface creates compounding inefficiencies, exacerbates human error, and limits business scalability. This project directly addresses these challenges by providing a fully automated, centralized, real-time inventory and logistics management portal.

## 1.2 Project Idea
The proposed system, titled the "Smart B2B Coca-Cola Wholesale Distributor Platform," is designed as a full-stack web application that completely digitizes and automates the entire supply-chain ordering process.

The core idea revolves around creating a dual-portal application architecture:

### Retailer Portal (Public / Partner Interface)
This interface natively allows business owners to:
- Register and securely apply for wholesale partnership credentials.
- Browse a real-time, animated public inventory catalog.
- Add varied crate quantities to an interactive cart.
- Submit centralized bulk purchase orders securely.
- Generate and download official `jsPDF` wholesale invoices dynamically.

### Admin Headquarters (Restricted Warehouse Dashboard)
This secured interface empowers fulfillment administrators to:
- Approve or revoke incoming Retailer Partnership Applications securely.
- Parse real-time revenue analytics tracked automatically via `Recharts` data visualization.
- Drill down into specific order payloads directly within expandable data tables.
- Mutate shipment statuses (Pending -> Dispatched -> Completed).
- Automatically sync the database to an on-disk `product.csv` master file, creating a bridge between legacy Excel accounting and local NoSQL MongoDB persistence.

## 1.3 Motivation
The motivation behind this project stems directly from observing critical real-world inefficiencies in supply-chain distribution logistics. Widespread local FMCG distributors lack the capital to adopt multi-million-dollar enterprise solutions like SAP, maintaining heavy dependence on manual data entry methods that slow down commerce drastically.

From an academic and technological perspective, this project provides the ultimate framework to implement and internalize cutting-edge, modern web engineering. It demands mastering the MERN stack (MongoDB, Express, React, Node.js) while integrating extremely advanced UI/UX principles via Framer Motion micro-animations, Glassmorphism, and responsive CSS token generation.

Additionally, the project explicitly aims to bridge the gap between heavy theoretical knowledge and practical workplace implementation—utilizing Node's generic `fs.watchFile` filesystem events to actively mutate a MongoDB database represents real-world systems architecture crossing the desktop-to-web threshold.

## 1.4 Scope of the Project
The scope of the Distributor Management portal defines its capabilities, current implementations, and extended potential horizons.

### 1.4.1 Current Scope
The active operational build zeroes in on obliterating core friction points in vendor-to-retailer transit management.
- **Node.js Automated File Parsing:** Admin users can natively manipulate a `product.csv` file using Microsoft Excel. The NodeJS watcher daemon automatically captures writes to this file, parses the buffer into JSON using `csv-parser`, and actively performs an UPSERT sweep across the MongoDB cluster—permanently migrating data changes to the live UI without user intervention.
- **Glassmorphism & Responsive Web Design:** Emulating top-tier Apple-grade UI semantics, utilizing heavy `blur` variables, and mapping a fully responsive CSS root-layer.
- **Framer Motion Micro-Animations:** Re-rendering React's Virtual DOM utilizing orchestrated `staggerChildren` components so the products load elegantly instead of rigidly.
- **Admin Logistics Pipeline:** Advanced expanding HTML5 tables tracking user object IDs directly mapped to encrypted JSON Web Tokens (JWT).

### 1.4.2 Future Scope
While functionally robust, future extensions of the system present massive corporate applicability:
- **Stripe/RazorPay Integration:** Incorporating secure banking API webhooks for instant monetary validation upon Retailer checkout.
- **Warehouse Driver Routing:** Connecting Google Maps APIs to the "Dispatched" flag in MongoDB, allowing routing algorithms to optimize delivery truck paths automatically for the distribution team based on the Retailer's geographic metadata.

## 1.5 Literature Survey
A literature survey involves analyzing existing methodologies, structural bottlenecks, and available 3rd party frameworks related to localized B2B distribution systems.

### 1.5.1 Existing Systems
1. **Traditional Manual Systems & Telegraphic Order Logging**
Many local town-level depots still rely strictly on:
- Spreadsheets emailed periodically to retailers.
- Telephone transcription of orders directly onto physical notepads.
**Limitations:**
- No real-time stock collision updates.
- Horrendously difficult to scale.
- Prone to transcription errors (shipping exactly the wrong items).

2. **Enterprise Resource Planning (ERP) Modules (e.g. Oracle NetSuite)**
Large-Scale Conglomerates utilize rigid legacy monoliths:
**Advantages:**
- Heavily interconnected with banking frameworks.
- Extreme data capacity.
**Limitations:**
- Astronomical licensing fees reaching six figures per year.
- Requires trained DBAs (Database Administrators) to run simple queries.
- Abysmally poor, archaic 1990s-era User Interfaces.

### 1.5.2 Comparative Analysis

| Feature | Phone / Ledger Logging | Big-Tech ERP Services | Our MERN Distributor Portal |
| --- | --- | --- | --- |
| **Real-Time Catalog** | Non-existent | Yes, but clunky | **Yes (Framer Motion UI)** |
| **Data Sync Method** | Manual rewriting | Heavy database pipelines | **Lightweight `csv-parser` Sweeping** |
| **Cost to Scale** | Massive labor costs | Thousands in licensing | **Virtually Free (Open Source)** |
| **UX Quality** | Human interface | Very complicated forms | **Premium "Light Mode" Glassmorphism** |
| **Order Tracking** | None | Yes | **Yes, with Expandable Payloads & PDF Receipts** |

---

# 2. Project Design

## 2.1 Hardware and Software Requirements

### 2.1.1 Hardware Requirements
The hardware requisite to host and scale this platform relies primarily upon web-hosting specifications rather than heavy client processing geometry.
- **Processor:** Minimum Dual-Core x86 (e.g., Intel Core i3 or VM Equivalent).
- **RAM:** Minimum 4GB (8GB recommended to natively run simultaneous Node daemons and Vite Dev servers).
- **Storage:** Minimum 20GB SSD for NPM cache volumes, native OS binaries, and basic database indexing.
- **Input/Output Devices:** Standard 1080p display for React responsive viewport auditing.

### 2.1.2 Software Requirements
This project runs entirely on an advanced JavaScript vertical environment, the MERN Stack.
- **Frontend Technologies:**
  - **React.js:** Single Page Application (SPA) mechanics.
  - **Vite:** High-performance ES module build server.
  - **Framer Motion:** Declarative component animations.
  - **Recharts:** Composable charting modules.
  - **jsPDF & jsPDF-Autotable:** Document Object Model rendering natively to printable vector sheets.
- **Backend Technologies:**
  - **Node.js:** Core server environment built on Chrome's V8 engine.
  - **Express.js:** Root routing and HTTP framework.
  - **cors / bcrypt / jsonwebtoken:** Native middleware to ensure CORS integrity and password cryptology.
  - **csv-parser:** Async streaming library converting physical Excel documents into Node Memory Objects.
- **Database Architecture:**
  - **MongoDB:** Natively storing non-uniform JSON artifacts instead of rigid SQL tables.
  - **Mongoose:** Object Data Modeling layer providing crucial schema validation over MongoDB objects.

## 2.2 Database Design

### 2.2.1 Introduction to Database Design
In a distribution environment where products (flavors, can sizes, bottle geometries) frequently adjust properties, a NoSQL JSON-oriented schema is heavily prioritized over strict SQL Relational tables.

### 2.2.2 MongoDB Collections Structure
The platform isolates concerns tightly across three main Collections:

**1. Users Collection**
Stores both administrators and retailers.
- `name` (String, Required)
- `email` (String, Unique)
- `password` (Encrypted Bcrypt String)
- `role` (Enum: `admin`, `retailer`)
- `status` (Enum: `Pending`, `Approved`) - Required before JWT tokens are successfully validated.

**2. Products Collection**
Generated dynamically by the backend Node `fs.watchFile` parser whenever `product.csv` changes.
- `id` (Custom String Mapper)
- `name` (String, Required)
- `price` (Number, USD to INR conversion logic scaling)
- `image` (URL string binding to web assets)
- `stock` (String Boolean: "Available")

**3. Orders Collection**
Stores a highly-nested sub-document tracking cart checkout contents.
- `retailer` (ObjectID referencing `Users`)
- `items`: [Array of Nested Sub-Documents] `->` `{ productId, name, quantity, price }`
- `total` (Computed final decimal)
- `status` (Enum: `Pending`, `Dispatched`, `Completed`)
- `timestamps` (Boolean True - auto-mounts `createdAt` payload).

### 2.2.3 Data Validation & Security
To prevent hostile API injections, Mongoose prevents unauthorized schema fields natively. All requests passing an active token are processed through a custom Express `protect()` middleware loop, returning `401 Unauthorized` if the token fails JWT signature verification.

## 2.3 Time / Hours Estimation

Following the Agile framework, development was rigorously staggered to ensure isolation of frontend stability vs backend REST reliability.

| SDLC Phase | Focus Area | Estimated Hours |
| --- | --- | --- |
| **Phase 1: Environment Setup** | Initializing Git, initializing `vite` scaffolding, connecting `mongoDB` using the ATLAS cluster connection strings. | 5 Hours |
| **Phase 2: Authentication Flows** | Engineering robust `bcrypt` hashing, constructing JWT middleware, executing role-checks during frontend client rendering. | 8 Hours |
| **Phase 3: File I/O Syncing** | Establishing global `node fs.watchFile` logic to dynamically flush and push thousands of CSV records into the Mongo instance efficiently. | 12 Hours |
| **Phase 4: Masterpiece UI Engine** | Scrapping default CSS for "Glassmorphism." Creating soft dropshadows, CSS variables, immersive landing pages, and fully staggered Framer Motion cascades across the entire Catalog array. | 16 Hours |
| **Phase 5: Logistics & Analytics** | Completing the Admin hierarchy loop. Creating the `Recharts` graphical metrics pipeline. Constructing the `jsPDF` coordinate engine ensuring digital receipts function natively based on dynamically calculated MongoDB tables. | 14 Hours |
| **Total Effort** | Full Stack Application Execution | **~55 Hours** |

---

# 3. System Architecture

## 3.1 Flow & System Mechanics

### 3.1.1 The Architecture Model
This is an isolated Client-Server API model. The client (React compiled by Vite) fundamentally hosts no secure computation. It is entirely dumb logic focused strictly on rendering and state distribution. The Server (Node) operates uniquely on Port 5000, intercepting JSON requests, decrypting token parameters, communicating securely with MongoDB, and piping an HTTP `200 OK` JSON artifact back over the network.

### 3.1.2 System Execution Diagram
*[INSERT ARCHITECTURE BLOCK DIAGRAM SCREENSHOT HERE]*
(Representing: Client Browser <-> HTTP Requests(Axios) <-> Express.js Router <-> MongoDB cluster & File System Observer).

## 3.2 The Asynchronous Parsing Module

A highly distinguishing technical architectural feature of this project is the internal sync mechanism separating manual CSV updates from the local Database.

**The Trigger Flow:**
1. Warehouse supplier updates `product.csv` on the desktop.
2. Node.js `fs.watchFile` identifies file stream modification by examining internal OS inode byte timestamps.
3. Express spins up a massive async array mapper: `csv() .on('data')`.
4. It iterates deeply over every single line of the file. If an item exists, it triggers a `find()`, otherwise a Mongoose document `create()`.
5. It cross-examines the final list of active CSV data versus the live production MongoDB Database, systematically issuing `.deleteMany()` cascading deletion instructions for legacy products that were removed from the Excel spreadsheet. 

This totally bridges the gap between old-world manual operation and high-end tech-world Web-API persistence.

---

# 4. Results and Discussion

## 4.1 Implementation Code Artifacts

The backend functionality enforces tight security paradigms utilizing middleware interceptors. Note how the Express REST logic actively protects endpoint mapping.

### 4.1.1 Order Registration Middleware (Express.js)
```javascript
app.post('/api/orders', protect, async (req, res) => {
  const { items, total } = req.body;
  if (items && items.length === 0) {
    return res.status(400).json({ message: 'No order items' });
  }

  const order = new Order({
    retailer: req.user._id,
    retailerName: req.user.name,
    items,     // Sub-document schema embedding the checkout cart securely
    total,
    status: 'Pending'
  });

  const createdOrder = await order.save();
  res.status(201).json(createdOrder);
});
```

### 4.1.2 React Framer Motion Entrance Syntax
By leveraging `AnimatePresence` and staggered `motion.div` structures, the UI loads beautifully at 60 FPS in the Chromium browser renderer natively.
```javascript
<motion.div 
  className="product-grid" 
  initial="hidden"
  animate="visible"
  variants={{
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  }}
>
   {products.map(product => (
      <motion.div 
         className="product-card glass-panel"
         variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
         whileHover={{ y: -5, boxShadow: 'var(--shadow-lg)' }}
      >
         {/* Internal Card Geometry */}
      </motion.div>
    ))}
</motion.div>
```

## 4.2 Application Output & Visual Feedback

### 4.2.1 The Immersive Public Landing Page
The primary index route operates as a consumer-grade corporate B2B marketing funnel, employing geometric typography (Google Inter) and gradient-overlay imagery.
**Output Expectation:** Users witness an animated, high-fidelity entry-point explaining warehouse advantages.
*[INSERT HOME PAGE SCREENSHOT HERE]*

### 4.2.2 Retailer Application Panel
Employing the `glass-panel` CSS object class, the application module sits beautifully suspended over the background gradient array, intercepting errors if they exist.
**Output Expectation:** Secure credential registration yielding to an Admin authorization queue state.
*[INSERT REGISTRATION SCREENSHOT HERE]*

### 4.2.3 Interactive Catalog & Sidebar Cart
Upon logging in, Retailers are brought to the primary purchasing dashboard. 
**Output Expectation:** The staggered-entrance animation yields an array of Coca-Cola, Sprite, and Fanta commodities. Modifying input fields binds safely into a floating fixed React Cart Sidebar state tracking instantaneous total values mathematically.
*[INSERT RETAILER DASHBOARD SCREENSHOT HERE]*

### 4.2.4 Real-Time Admin LineChart Logistics
The Warehouse Administrator routes intercept raw data streams to render an aggregated `Recharts` container block displaying exact gross margins on a responsive graph. Furthermore, expanding `<ChevronDown/>` rows visibly unveils payload dependencies directly.
**Output Expectation:** Beautiful visual metrics mapping daily organizational growth.
*[INSERT ADMIN DASHBOARD SCREENSHOT HERE]*

### 4.2.5 The Final jsPDF Wholesale Digital Invoice
When products are shipped (`Completed`), pressing Download executes geometric vector rendering locally in the client’s browser architecture.
**Output Expectation:** A correctly formatted, red/gray branded physical Table receipt mapping exact line items and generating an automated PDF without needing a separate backend templating engine.
*[INSERT PDF DOCUMENT SCREENSHOT HERE]*

---

## 4.3 Automated Logic & System Testing

### 4.3.1 Functionality Checks
| Test Case Goal | Description / Steps | End Execution Result | Verification Status |
| --- | --- | --- | --- |
| **Retailer Unauthorized Loop** | Try to open `/retailer/dashboard` manually in URL bar without having an active JSON token. | React Router inherently rejects loading the DOM component, returning user back to `./login`. | `PASS` |
| **Admin Privilege Verification** | Inject a normal user Token, and try to `fetch('/api/retailers')`. | The Express `admin` middleware detects role mismatches. Responds internally with HTTP `401`. | `PASS` |
| **CSV Real-Time Syncing** | Directly open `product.csv`, type a random ghost product like "Coke Ultra", and save file. | Node Daemon triggers file stream change. Console logs sync execution. React hot-reloads data in 1 second displaying "Coke Ultra". | `PASS` |
| **Cart Float Geometry** | Type `50` into product ID box, hit Add Cart. | JS isolates `filter()`, pushes specific target math, calculates `price * 50`. Updates total immediately on sidebar viewport. | `PASS` |

---

# 5. Conclusion & Future Outlook

## 5.1 Project Conclusion
The Smart B2B Coca-Cola Wholesale Distributor Platform entirely modernizes legacy supply-chain dependencies. By eliminating physical ledgers and completely abstracting data logistics into an ultra-premium consumer-grade digital environment, massive distribution warehouses can functionally bridge the gap between their administrative operations and their grassroots retail clientele.

Through the successful marriage of NoSQL flexibility, NodeJS system events (`fs.watch` binding native filesystem I/O directly over to modern WebSocket/REST mechanics), and world-class DOM rendering procedures (Vite + React + Framer), the system accomplishes highly robust, real-time scalability structurally fit for millions of payload computations per day.

## 5.2 Key Advantages Unlocked
- **Asymmetric Extensibility:** A completely disparate codebase (React front, Node back) means we can launch mobile iOS apps connecting directly to port 5000 in the future without rewriting core logic.
- **Glassmorphic Aesthetical Edge:** Rather than utilizing sterile bootstrap matrices, the UI operates seamlessly with sub-pixel animations.
- **Operational Data Science:** Instantly understanding business growth organically using `Recharts` rather than forcing staff to manually read Excel logs individually.

## 5.3 Future Potential Upgrades
1. **Live GPS Routing Dispatch Systems:** Empower administrators to link real-time Google Maps coordinate keys whenever they trigger the "Dispatched" sequence, effectively pushing coordinates down to a tablet application sitting in the Coca-Cola Delivery Truck's dashboard.
2. **Financial Institution APIs:** Replacing the concept of generic "ordering" by chaining directly with Plaid or Stripe API Checkout components to immediately capture bank funds securely online.
3. **PWA Mobile Conversion:** Utilizing `service-workers` to cache the website to function natively on standard retail staff smartphones inside regions lacking solid LTE connectivity infrastructure.

---
__END OF REPORT__
