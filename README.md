# 📊 Sheets Clone — Real-Time Collaborative Spreadsheet

A full-stack, real-time collaborative spreadsheet application built from scratch. Users can create spreadsheets, edit cells with formulas, share sheets with collaborators, and see live updates — all powered by WebSockets.

---

## 🎯 Key Features

| Feature | Description |
|---|---|
| **Real-Time Collaboration** | Multiple users can edit the same sheet simultaneously via Socket.IO, with live cell updates and cursor tracking |
| **Formula Engine** | Supports cell references (`=A1+B2`), arithmetic, and functions (`SUM`, `AVERAGE`, `COUNT`, `MIN`, `MAX`) with range syntax (`=SUM(A1:A10)`) |
| **Dependency Propagation** | Changing a cell automatically recalculates all dependent cells in a cascading manner |
| **Cell History** | Every cell edit is recorded with old/new values, timestamps, and the user who made the change |
| **Sheet Sharing** | Owner can share sheets with other users as "Viewer" or "Editor" via email lookup |
| **Cell Formatting** | Bold, italic, and underline formatting applied per-cell via the toolbar |
| **Authentication** | JWT-based auth with bcrypt password hashing and Zod request validation |
| **Dynamic Grid** | Users can add rows and columns on the fly (5, 10, 20 at a time) |
| **Dashboard** | View owned and shared sheets, create/rename/delete sheets with confirmation modals |
| **Dockerized** | Full Docker Compose setup — one command to run the entire stack |

---

## 🏗️ Architecture Overview

```
┌──────────────────────────────────────────────────────────────────────┐
│                          Docker Compose                              │
│                                                                      │
│  ┌─────────────────┐    ┌────────────────────┐    ┌───────────────┐  │
│  │    Frontend      │    │     Backend         │    │   MongoDB     │  │
│  │  React + Vite    │◄──►│  Express + Socket.IO│◄──►│  Database     │  │
│  │  Port: 5173      │    │  Port: 8008         │    │  Port: 27017  │  │
│  └─────────────────┘    └────────────────────┘    └───────────────┘  │
│                                                                      │
│  HTTP: REST API (auth, CRUD)        WebSocket: Real-time cell        │
│  Axios + React Query                updates, cursor tracking         │
└──────────────────────────────────────────────────────────────────────┘
```

### Data Flow — Real-Time Cell Update

```
User types in Cell A1
        │
        ▼
┌─ Frontend ──────────────────────────────────────────────────┐
│  1. Optimistic update (local state via Zustand)             │
│  2. If formula: evaluate locally for instant feedback       │
│  3. Emit 'client-update-cell' via Socket.IO                 │
└─────────────────────────────────────────────────────────────┘
        │
        ▼
┌─ Backend (SocketService) ───────────────────────────────────┐
│  4. Receive event, find sheet in DB                         │
│  5. If formula: evaluate via FormulaEngine, store result    │
│  6. Extract cell dependencies for future propagation        │
│  7. Recalculate all dependent cells (cascade)               │
│  8. Persist updated data to MongoDB                         │
│  9. Record edit in History collection (old → new value)     │
│ 10. Broadcast 'server-update-cell' to all users in room     │
└─────────────────────────────────────────────────────────────┘
        │
        ▼
┌─ All Connected Clients ─────────────────────────────────────┐
│ 11. Receive update, patch local state                       │
│ 12. Recalculate any local dependents                        │
│ 13. UI re-renders with new values                           │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| **React 18** | UI library with component-based architecture |
| **TypeScript** | Static typing across the entire frontend |
| **Vite** | Fast build tool and dev server with HMR |
| **Zustand** | Lightweight state management for auth and sheet state |
| **React Query** | Server state management, caching, and mutations for API calls |
| **Socket.IO Client** | Real-time bidirectional communication with the backend |
| **Axios** | HTTP client with centralized interceptor for JWT auth |
| **styled-components** | CSS-in-JS styling for component-level scoped styles |
| **Tailwind CSS** | Utility-first CSS for layout and rapid prototyping |
| **Immer** | Immutable state updates (used inside Zustand store) |
| **Lucide React** | Icon library for UI elements |
| **React Router v6** | Client-side routing with protected routes |

### Backend

| Technology | Purpose |
|---|---|
| **Express 5** | Web framework for REST API |
| **TypeScript** | Static typing across the entire backend |
| **Mongoose** | MongoDB ODM with schema validation |
| **Socket.IO** | WebSocket server for real-time collaboration |
| **JWT (jsonwebtoken)** | Stateless authentication with 7-day token expiry |
| **bcrypt** | Password hashing with salt rounds |
| **Zod** | Runtime request validation schemas |
| **Winston** | Structured logging with file and console transports |
| **Winston-Loki** | Optional Grafana Loki transport for production log aggregation |
| **Morgan** | HTTP request logging middleware |

### Infrastructure

| Technology | Purpose |
|---|---|
| **Docker Compose** | Multi-container orchestration (frontend + backend + MongoDB) |
| **MongoDB** | NoSQL document database for sheet, user, and history data |

---

## 📁 Project Structure

```
sheets-clone/
├── docker-compose.yml           # Orchestrates all 3 services
├── .env.example                 # Environment variable template
│
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── server.ts            # Entry point — HTTP server + Socket.IO init
│       ├── app.ts               # Express app setup (CORS, middleware, DB)
│       ├── config/
│       │   ├── db.config.ts     # MongoDB connection (Mongoose)
│       │   ├── env.config.ts    # Centralized env variable access
│       │   └── router.config.ts # Auto-registers route files dynamically
│       ├── controllers/
│       │   ├── auth.controller.ts   # Register + Login (Zod validation)
│       │   └── sheet.controller.ts  # All sheet CRUD + sharing + history
│       ├── middlewares/
│       │   └── auth.middleware.ts    # JWT verification guard
│       ├── models/
│       │   ├── user.model.ts        # User schema (name, email, password)
│       │   ├── sheet.model.ts       # Sheet schema (grid data, collaborators)
│       │   └── history.model.ts     # Cell edit history schema
│       ├── services/
│       │   ├── sheet.service.ts     # Business logic for sheet operations
│       │   ├── socket.service.ts    # WebSocket event handlers
│       │   ├── formula.service.ts   # Formula parsing & evaluation engine
│       │   └── history.service.ts   # Cell history recording & retrieval
│       ├── types/
│       │   ├── user.types.ts        # IUser interface
│       │   ├── request.types.ts     # AuthRequest (Express + JWT user)
│       │   ├── sheet.types.ts       # ICell, ISheetDocument, socket DTOs
│       │   └── history.types.ts     # IHistoryDocument
│       └── shared/
│           └── logger.shared.ts     # Winston logger (file + console + Loki)
│
├── frontend/
│   ├── Dockerfile
│   ├── package.json
│   ├── vite.config.cjs
│   ├── tailwind.config.js
│   └── src/
│       ├── main.tsx                  # App entry (React Query + Router)
│       ├── App.tsx                   # Route definitions + ProtectedRoute
│       ├── lib/
│       │   └── api.ts               # Axios instance + JWT interceptor
│       ├── store/
│       │   ├── useAuthStore.ts      # Zustand auth state (persisted)
│       │   └── useSheetStore.ts     # Zustand sheet state (data, socket, cursors)
│       ├── hooks/
│       │   ├── useAuth.ts           # Auth API hooks
│       │   ├── useSheet.ts          # Single sheet fetch + socket hook
│       │   └── useSheets.ts         # React Query hooks for sheet CRUD
│       ├── pages/
│       │   ├── AuthPage.tsx         # Login/Signup switcher
│       │   ├── Login.tsx            # Login form with password toggle
│       │   ├── Signup.tsx           # Registration form with password toggle
│       │   ├── Dashboard.tsx        # Sheet list (owned + shared)
│       │   └── SheetPage.tsx        # Main spreadsheet editor
│       ├── components/
│       │   ├── ShareModal.tsx       # Share sheet via email with permissions
│       │   ├── CreateSheetModal.tsx  # Create new sheet (title, rows, cols)
│       │   ├── FormulaBar.tsx       # Formula/value input bar
│       │   ├── Dashboard/
│       │   │   ├── SheetActionMenu.tsx    # Rename/Delete dropdown
│       │   │   ├── RenameSheetModal.tsx   # Rename confirmation
│       │   │   └── DeleteConfirmModal.tsx # Delete confirmation
│       │   └── Spreadsheet/
│       │       ├── Grid.tsx         # Spreadsheet grid with headers
│       │       ├── Cell.tsx         # Individual editable cell
│       │       └── Toolbar.tsx      # Formatting buttons + add rows/cols
│       ├── styles/                  # styled-components for each component
│       ├── types/
│       │   ├── sheet.ts             # ICell, ISheet interfaces
│       │   ├── auth.types.ts        # AuthUser, AuthState interfaces
│       │   ├── store.types.ts       # SheetState, CursorData interfaces
│       │   └── component.types.ts   # All component prop interfaces
│       └── utils/
│           ├── formulas.ts          # Client-side formula evaluation
│           └── sheetUtils.ts        # Column index ↔ letter conversion
```

---

## 🔌 API Reference

### Authentication

| Method | Endpoint | Body | Description |
|---|---|---|---|
| `POST` | `/api/v1/auth/register` | `{ name, email, password }` | Register a new user |
| `POST` | `/api/v1/auth/login` | `{ email, password }` | Login, returns JWT token + user |

### Sheets (all require `Authorization: Bearer <token>`)

| Method | Endpoint | Body | Description |
|---|---|---|---|
| `POST` | `/api/v1/sheet` | `{ title, rows?, cols? }` | Create a new sheet |
| `GET` | `/api/v1/sheet` | — | Get all sheets owned by user |
| `GET` | `/api/v1/sheet/shared/with-me` | — | Get sheets shared with user |
| `GET` | `/api/v1/sheet/users/all` | — | Get all users (for share modal) |
| `GET` | `/api/v1/sheet/:id` | — | Get single sheet by ID |
| `PUT` | `/api/v1/sheet/:id` | `{ title?, rows?, cols? }` | Update sheet metadata |
| `DELETE` | `/api/v1/sheet/:id` | — | Delete sheet (owner only) |
| `POST` | `/api/v1/sheet/:id/share` | `{ email, permission }` | Share sheet with user |
| `GET` | `/api/v1/sheet/:id/history/:row/:col` | — | Get cell edit history |
| `POST` | `/api/v1/sheet/:id/add-rows` | `{ count }` | Add rows to sheet |
| `POST` | `/api/v1/sheet/:id/add-columns` | `{ count }` | Add columns to sheet |
| `POST` | `/api/v1/sheet/:id/save` | `{ data }` | Explicit save of sheet data |

### WebSocket Events

| Event | Direction | Payload | Description |
|---|---|---|---|
| `join-sheet` | Client → Server | `sheetId` | Join a sheet room for real-time updates |
| `client-update-cell` | Client → Server | `{ sheetId, row, col, value?, style?, userId }` | Send a cell update |
| `server-update-cell` | Server → Client | `{ row, col, value, formula?, style?, userId }` | Receive a cell update |
| `client-cursor-move` | Client → Server | `{ sheetId, row, col, userId, userName }` | Send cursor position |
| `server-cursor-move` | Server → Client | `{ userId, userName, row, col }` | Receive other user's cursor |

---

## 🧮 Formula Engine

The backend includes a custom formula engine (`FormulaEngine` class) that supports:

| Category | Examples |
|---|---|
| **Cell References** | `=A1`, `=A1+B2`, `=A1*B2+C3` |
| **Arithmetic** | `=10+20`, `=(A1+A2)*2` |
| **SUM** | `=SUM(A1:A10)` — sum of range |
| **AVERAGE** | `=AVERAGE(B1:B5)` — mean of range |
| **COUNT** | `=COUNT(A1:A20)` — count of numeric cells |
| **MIN / MAX** | `=MIN(C1:C10)`, `=MAX(D1:D5)` |
| **Mixed** | `=SUM(A1:A5)+B1*2` |

### How It Works

1. **Parse**: Extract the expression after `=`
2. **Expand Functions**: Convert `SUM(A1:A5)` → computed sum value
3. **Resolve References**: Replace `A1`, `B2` etc. with their current values from the data map
4. **Evaluate**: Use JavaScript strict-mode evaluation for the final arithmetic
5. **Dependency Tracking**: On each formula save, extract all referenced cells and store as `dependencies[]`
6. **Cascading Recalculation**: When any cell changes, all cells listing it as a dependency are recalculated recursively

---

## 🗄️ Database Schema

### User Collection

```javascript
{
  name:      String,     // required
  email:     String,     // required, unique
  password:  String,     // bcrypt hashed
  createdAt: Date,       // auto (timestamps)
  updatedAt: Date        // auto (timestamps)
}
```

### Sheet Collection

```javascript
{
  title:         String,           // default: "Untitled Spreadsheet"
  owner:         ObjectId → User,  // ref to owner
  collaborators: [                 // array of shared users
    {
      user:       ObjectId → User,
      permission: "view" | "edit"
    }
  ],
  rows:          Number,           // default: 20
  cols:          Number,           // default: 10
  data: {                          // sparse map: "row-col" → cell data
    "0-0": { value: "Hello", formula: null, style: { bold: true }, dependencies: [] },
    "0-1": { value: "30",    formula: "=A1+B1", style: null, dependencies: ["0-0", "1-0"] }
  },
  createdAt: Date,
  updatedAt: Date
}
```

### History Collection

```javascript
{
  sheetId:   ObjectId → Sheet,   // which sheet
  row:       Number,             // cell row
  col:       Number,             // cell column
  oldValue:  String,             // value before edit
  value:     String,             // value after edit
  userId:    ObjectId → User,    // who made the edit
  timestamp: Date,               // when the edit happened
}
// Compound index: { sheetId, row, col, timestamp: -1 }
```

---

## 🔐 Authentication Flow

```
┌─────────┐         ┌─────────┐         ┌──────────┐
│  Client  │         │ Backend │         │ MongoDB  │
└────┬────┘         └────┬────┘         └────┬─────┘
     │  POST /register    │                   │
     │  {name,email,pwd}  │                   │
     │───────────────────►│  Zod validate     │
     │                    │  bcrypt.hash(pwd)  │
     │                    │──────────────────►│ Save user
     │    201 Created     │◄─────────────────│
     │◄───────────────────│                   │
     │                    │                   │
     │  POST /login       │                   │
     │  {email, password} │                   │
     │───────────────────►│  bcrypt.compare   │
     │                    │  jwt.sign(userId)  │
     │  { token, user }   │                   │
     │◄───────────────────│                   │
     │                    │                   │
     │  GET /sheet        │                   │
     │  Auth: Bearer <t>  │                   │
     │───────────────────►│  jwt.verify(t)    │
     │                    │  req.user = decoded│
     │    sheet data      │◄─────────────────│
     │◄───────────────────│                   │
```

- **Token expiry**: 7 days
- **Storage**: Token is persisted in `localStorage` via Zustand's `persist` middleware
- **Interceptor**: Axios interceptor auto-attaches `Authorization: Bearer <token>` to every API request

---

## 🚀 Getting Started

### Prerequisites

- **Docker** and **Docker Compose** installed
- OR **Node.js 18+** and **MongoDB** running locally

### Option 1: Docker (Recommended)

```bash
# 1. Clone the repository
git clone <repository-url>
cd sheets-clone

# 2. Create environment file
cp .env.example .env

# 3. Build and run all services
docker compose up --build

# 4. Open the app
# Frontend:  http://localhost:5173
# Backend:   http://localhost:8008
# MongoDB:   localhost:27017
```

### Option 2: Local Development

```bash
# 1. Start MongoDB locally (or use MongoDB Atlas)
mongod --dbpath /path/to/data

# 2. Backend
cd backend
npm install
cp ../.env.example .env    # Edit MONGO_URI if needed
npm run dev                # Starts on port 8008

# 3. Frontend (in a new terminal)
cd frontend
npm install
npm run dev                # Starts on port 5173
```

### Environment Variables

| Variable | Default | Description |
|---|---|---|
| `PORT` | `8008` | Backend server port |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/sheets_clone` | MongoDB connection string |
| `MONGO_ROOT_USER` | `root` | MongoDB root username (Docker) |
| `MONGO_ROOT_PASSWORD` | `password` | MongoDB root password (Docker) |
| `JWT_SECRET` | `supersecretkey` | Secret key for JWT signing |
| `VITE_API_URL` | `http://localhost:8008/api/v1` | Frontend API base URL |
| `VITE_SOCKET_URL` | `http://localhost:8008` | Frontend Socket.IO URL |
| `LOKI_LOGGER_HOST` | `http://localhost:3100` | Grafana Loki URL (optional) |

---

## 📐 Design Decisions

### Why Zustand over Redux?

Zustand provides a simpler API with less boilerplate. For a project of this scale, Zustand's lightweight store with Immer integration gives us immutable updates without Redux's action/reducer ceremony. The persisted auth store keeps users logged in across page refreshes.

### Why Socket.IO over plain WebSockets?

Socket.IO provides automatic reconnection, room-based event broadcasting (each sheet is a room), and fallback to HTTP long-polling when WebSockets aren't available. The "room" abstraction (`socket.join(sheetId)`) maps perfectly to our sheet collaboration model.

### Why sparse data map (`Record<string, ICell>`) over a 2D array?

Spreadsheets are inherently sparse — most cells are empty. Storing only non-empty cells as `"row-col" → ICell` keeps memory usage low and MongoDB documents small. A 1000×26 grid would need 26,000 array entries but typically has <100 filled cells.

### Why server-side formula evaluation?

Formulas are evaluated on both client (optimistic, for instant feedback) and server (authoritative, for data consistency). The server is the source of truth — it evaluates, persists, and broadcasts the computed value to all connected clients.

### Why Winston + Loki?

Winston provides structured JSON logging with configurable transports. In development, logs go to console and files. In production, the optional Loki transport enables centralized log aggregation in Grafana without changing any application code.

### Why auto-registered routes?

The `router.config.ts` dynamically scans the `routes/` directory and registers each file as `/api/v1/<filename>`. Adding a new resource requires only creating a new route file — no manual registration needed.

---

## 🧪 End-to-End Verification Script

The project includes a verification script at `backend/src/scripts/verify_e2e.ts` that tests the full flow:

1. **Register** a test user
2. **Login** and receive a JWT token
3. **Create** a new sheet
4. **Connect** to Socket.IO and join the sheet room
5. **Update** Cell A1 = 10, Cell B1 = 20 via socket events
6. **Set** Cell C1 = `=A1+B1` and verify the server computes `30`
7. **Verify** persistence by fetching the sheet via REST API

---

## 📝 License

This project is for educational and demonstration purposes.
