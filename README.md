# InboundFlow – Smart Material Tracking & Production Readiness Management System

**Code Variant – National Level Hackathon | Protocol 03 | Problem ID: CV-P03-043**

## Project Overview

InboundFlow is an intelligent material tracking and production readiness management system designed to improve material visibility and inventory management in manufacturing industries.

It provides end-to-end tracking of materials from Purchase Order creation to Production Readiness, helping organizations monitor material movement, identify shortages, prevent incorrect stock entries and make informed production decisions.

## Problem Statement

Manufacturing industries often face difficulties in tracking incoming materials, managing inventory, identifying shortages and ensuring timely production. Manual tracking can lead to inaccurate stock records, delayed updates and production interruptions.

## Proposed Solution

InboundFlow provides a centralized digital platform to track material movement, maintain accurate stock records, monitor material availability and evaluate production readiness.

## Key Features

1. **Centralized Dashboard** – Displays material tracking and operational status.
2. **Purchase Order Management** – Tracks purchase orders and outstanding quantities.
3. **Dispatch Tracking** – Monitors dispatched materials.
4. **Gate Arrival Management** – Records incoming material arrivals.
5. **Stores Receipt Management** – Records accepted, damaged and rejected quantities.
6. **Stock Ledger** – Maintains transaction-based inventory records.
7. **Production Readiness** – Identifies whether materials are READY, PARTIALLY READY or NOT READY.
8. **Shortage Detection** – Identifies material shortages and suggests procurement quantities.
9. **Real-Time Updates** – Uses Socket.IO for live updates.
10. **Role-Based Access** – Supports different operational user roles.
11. **Audit Tracking** – Maintains records of important transactions.
12. **CSV Export** – Supports exporting operational data.

## Material Tracking Workflow

Purchase Order → Dispatch → Gate Arrival → Stores Receipt → Stock Ledger → Production Readiness

## Technology Stack

- Frontend: React, TypeScript, Vite, Tailwind CSS
- Backend: Node.js, Express.js
- Database: SQLite
- Real-Time Communication: Socket.IO
- Authentication: JWT
- Testing: Automated API Tests
- Development Tools: VS Code, Git, GitHub
- Deployment: Render

## Innovation and Uniqueness

- Complete material lifecycle visibility through a single platform.
- Automatic stock updates based only on accepted quantities.
- Prevention of duplicate and invalid material receipts.
- Production readiness calculated using available inventory.
- Automated shortage identification and procurement suggestions.
- Immutable stock ledger and audit records.
- Role-based access for different departments.

## Expected Impact

- Reduces manual material tracking.
- Improves inventory accuracy.
- Helps identify shortages early.
- Improves coordination between stores and production teams.
- Supports timely production planning.
- Increases transparency and accountability.

## Installation and Execution

**Prerequisites:** Node.js 18+, npm and VS Code.

Clone the repository:

```bash
git clone https://github.com/sarathkumarraids2025/InBoundFlow1.git
cd InBoundFlow1
```

Install dependencies:

```bash
npm.cmd run install:all
```

Initialize demo data:

```bash
npm.cmd run seed
```

Start the application:

```bash
npm.cmd run dev
```

Open the application:

http://localhost:5173

## Demo Login Credentials

Password for all accounts: `Demo@123`

| Role | Email |
|---|---|
| Supply Chain Manager | manager@inboundflow.demo |
| Gate & Stores Staff | gate@inboundflow.demo |
| Production Supervisor | production@inboundflow.demo |
| Plant Leader | leader@inboundflow.demo |

## Testing

Run automated tests:

```bash
npm.cmd test
```

The project includes 26 automated end-to-end API checks covering material tracking, stock calculations, duplicate receipt prevention, role restrictions, production readiness and audit records.

## Deployment on Render

Build Command:

```bash
npm run render:build
```

Start Command:

```bash
npm run render:start
```

Health Check Path:

```text
/api/health
```

The project includes a `render.yaml` Blueprint for simplified deployment.

## Future Enhancements

- Integration with real-time ERP systems.
- IoT-based material tracking.
- Automated supplier notifications.
- Advanced demand forecasting.
- Production planning analytics.

## Project Repository

GitHub: https://github.com/sarathkumarraids2025/InBoundFlow1

## Project Status

Hackathon demonstration build using synthetic data. Not intended for production use without further validation and deployment hardening.
