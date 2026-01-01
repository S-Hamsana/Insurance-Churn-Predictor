# 🎨 Visual Guide - Insurance Churn Prediction Dashboard

## 📱 Layout Overview

```
┌─────────────────────────────────────────────────────────┐
│ 🔶 Insurance Churn Prediction System                   │ ← Navbar
├─────────────────────────────────────────────────────────┤
│                                                         │
│ ┌──────────┐  ┌────────────────────────────────────┐   │
│ │          │  │                                    │   │
│ │ 📊 DASH  │  │   MAIN CONTENT AREA                │   │
│ │ 📤 UPLD  │  │   (Dashboard / Upload / etc)       │   │
│ │ 🔮 PRED  │  │                                    │   │
│ │ 📈 ANLY  │  │   Responsive to content            │   │
│ │          │  │                                    │   │
│ └──────────┘  └────────────────────────────────────┘   │
│   Sidebar      Content                                 │
│   (16rem)      (Flex grow)                             │
│                                                         │
├─────────────────────────────────────────────────────────┤
│ XGBoost-Based Insurance Churn Prediction System        │ ← Footer
└─────────────────────────────────────────────────────────┘
```

---

## 📄 Page Layouts

### 1️⃣ Login Page
```
                        ┌─────────────────────┐
                        │   🔵 IC             │
                        │   Insurance Churn   │
                        │   Admin Dashboard   │
                        │                     │
                        │ Admin Login         │
                        │ ─────────────────── │
                        │ Email: ___________  │
                        │ Pass:  ___________  │
                        │ [Sign In]           │
                        │                     │
                        │ Demo credentials... │
                        └─────────────────────┘
                    Centered on gradient bg
```

### 2️⃣ Dashboard Page
```
┌─────────────────────────────────────────────────────┐
│ Dashboard                                           │
│ Overview of customer churn predictions              │
│                                                     │
│ ┌──────────────┬──────────────┬──────────────┐     │
│ │ 👥 Customers │ ⚠️ Churn     │ 📊 Rate      │     │
│ │   Total: 45  │   Risk: 12   │   26.7%      │     │
│ └──────────────┴──────────────┴──────────────┘     │
│                                                     │
│ ┌──────────────┐                                   │
│ │ ✅ Retention │                                   │
│ │    73.3%     │                                   │
│ └──────────────┘                                   │
│                                                     │
│ Getting Started                                     │
│ ────────────────                                   │
│ 1. Upload your customer CSV file...               │
│ 2. Wait for ML model processing...                │
│ 3. View detailed predictions...                   │
│ 4. Analyze trends...                              │
│                                                     │
│ ✓ Successfully loaded 45 customer records         │
└─────────────────────────────────────────────────────┘
```

### 3️⃣ Upload CSV Page
```
┌─────────────────────────────────────────────────────┐
│ Upload CSV                                          │
│ Upload customer policy data for churn prediction    │
│                                                     │
│ ┌─────────────────────────────────────────────┐    │
│ │ 📁 Drag and drop your CSV file              │    │
│ │ or click to select                          │    │
│ │                                             │    │
│ │ [Browse Files]                              │    │
│ └─────────────────────────────────────────────┘    │
│                                                     │
│ ✓ sample_data.csv                                  │
│   25.3 KB                                           │
│                                                     │
│ [Upload & Get Predictions]                         │
│                                                     │
│ CSV File Format                                     │
│ ──────────────                                      │
│ Your file should include:                          │
│ • customer_id                                      │
│ • age                                              │
│ • vehicle_type                                     │
│ • policy_package                                   │
│ • premium_amount                                   │
│ • tenure_years                                     │
└─────────────────────────────────────────────────────┘
```

### 4️⃣ Predictions Table Page
```
┌─────────────────────────────────────────────────────┐
│ Predictions                                         │
│ 45 customers                                        │
│                                                     │
│ Search by Customer ID: __________________          │
│ ☐ Show only churned customers                      │
│                                                     │
│ ┌──────────────────────────────────────────────┐   │
│ │ ID      │ Age │ Type  │ Package  │ Premium  │   │
│ ├──────────────────────────────────────────────┤   │
│ │ CUST001 │ 35  │ sedan │ Premium  │ $1200    │   │
│ │ CUST002 │ 42  │ suv   │ Basic    │ $850 ❌  │   │
│ │ CUST003 │ 28  │ truck │ Basic    │ $950     │   │
│ │ CUST004 │ 55  │ sedan │ Premium  │ $1500 ❌ │   │
│ └──────────────────────────────────────────────┘   │
│                      Red = Churn                    │
│                                                     │
│ Page 1 of 5 [← Prev] [Next →]                      │
└─────────────────────────────────────────────────────┘
```

### 5️⃣ Analytics Page
```
┌──────────────────────────────────────────────────┐
│ Analytics                                        │
│                                                  │
│ ┌──────────────┐  ┌──────────────────────────┐  │
│ │ Churn Status │  │ By Policy Package        │  │
│ │ 🥧 Pie Chart │  │ 📊 Bar Chart            │  │
│ │              │  │                          │  │
│ │ ▓ Churn: 12  │  │ Premium ▓▓▓▓ 8          │  │
│ │ ░ Renew: 33  │  │ Basic   ▓▓ 4             │  │
│ └──────────────┘  └──────────────────────────┘  │
│                                                  │
│ ┌──────────────────────────────────────────┐    │
│ │ By Vehicle Type                          │    │
│ │ sedan ▓▓▓▓▓ 15                           │    │
│ │ suv   ▓▓▓ 9                              │    │
│ │ truck ▓▓ 6                               │    │
│ │ coupe ▓ 3                                │    │
│ └──────────────────────────────────────────┘    │
└──────────────────────────────────────────────────┘
```

---

## 🎨 Color & Component Usage

### Buttons
```
┌─────────────────────────────────────────┐
│ [Primary Button]  ← Blue background     │
│ [Secondary]       ← Gray background     │
│ [Delete]          ← Red background      │
└─────────────────────────────────────────┘
```

### Cards
```
┌─────────────────────────────────────────┐
│ White background, shadow, padding       │
│                                         │
│ Used for: metrics, data display, forms  │
└─────────────────────────────────────────┘
```

### Form Inputs
```
┌─────────────────────────────────────────┐
│ Email: [_________________________]      │
│        Light border on focus blue       │
│        Consistent styling across app    │
└─────────────────────────────────────────┘
```

---

## 📊 Data Flow Visualization

```
┌──────────────┐
│ User Uploads │
│   CSV File   │
└──────────────┘
       │
       ▼
┌──────────────────────────┐
│ UploadPage validates     │
│ - CSV format check       │
│ - File size display      │
└──────────────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Axios makes POST request │
│ to /predict endpoint     │
└──────────────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Backend XGBoost model    │
│ processes predictions    │
└──────────────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Response with array of   │
│ predictions returned     │
└──────────────────────────┘
       │
       ▼
┌──────────────────────────┐
│ DataContext stores       │
│ predictions in global    │
│ state via setPredictions │
└──────────────────────────┘
       │
       ├─────────────────────────┬──────────────┬──────────────┐
       ▼                         ▼              ▼              ▼
   ┌────────┐  ┌──────────┐  ┌─────────┐  ┌──────────┐
   │Dashboard│  │Predictions│  │Analytics│  │UploadPage│
   │Displays │  │Table with │  │Charts   │  │Show      │
   │metrics  │  │filter/    │  │display  │  │Success   │
   │         │  │search/    │  │data     │  │message   │
   │         │  │pagination │  │         │  │          │
   └────────┘  └──────────┘  └─────────┘  └──────────┘
```

---

## 🧩 Component Hierarchy

```
App.tsx
├── LoginPage (if not logged in)
│
└── MainLayout (if logged in)
    ├── Navbar
    │   └── Project Title
    │
    ├── Sidebar
    │   ├── Dashboard link
    │   ├── Upload CSV link
    │   ├── Predictions link
    │   └── Analytics link
    │
    ├── MainContent (based on active page)
    │   ├── DashboardPage
    │   │   ├── Metric Cards
    │   │   └── Info sections
    │   │
    │   ├── UploadPage
    │   │   ├── Drag-drop zone
    │   │   ├── File display
    │   │   └── Upload button
    │   │
    │   ├── PredictionsPage
    │   │   ├── Search input
    │   │   ├── Filter checkbox
    │   │   ├── Table
    │   │   └── Pagination
    │   │
    │   └── AnalyticsPage
    │       ├── Pie chart
    │       ├── Bar chart 1
    │       └── Bar chart 2
    │
    └── Footer
        └── Attribution text
```

---

## 🎯 User Interaction Flow

```
START
  │
  ▼
┌─────────────────┐
│ See Login Page  │
└─────────────────┘
  │ (enter any credentials)
  ▼
┌─────────────────┐
│ Click Sign In   │
└─────────────────┘
  │
  ▼
┌─────────────────┐
│ See Dashboard   │ ◄─── Shows metrics (0 if no data)
└─────────────────┘
  │
  ▼ (Click Upload CSV)
┌─────────────────┐
│ Upload Page     │
└─────────────────┘
  │
  ▼ (Drag CSV or click browse)
┌─────────────────┐
│ Select File     │
└─────────────────┘
  │
  ▼ (Click Upload)
┌─────────────────┐
│ Loading state   │
│ (spinner shown) │
└─────────────────┘
  │
  ▼ (Backend processes)
┌─────────────────┐
│ Success/Error   │
│ message shown   │
└─────────────────┘
  │
  ▼ (Click Predictions)
┌─────────────────┐
│ See Table       │ ◄─── With real data
│ - Search        │
│ - Filter        │
│ - Pagination    │
└─────────────────┘
  │
  ▼ (Click Analytics)
┌─────────────────┐
│ See Charts      │ ◄─── Based on data
│ - Pie chart     │
│ - Bar charts    │
└─────────────────┘
  │
  ▼
END (or go back to Dashboard)
```

---

## 📐 Responsive Design Breakpoints

```
Mobile (< 640px)
├── Single column layout
├── Full-width inputs
├── Sidebar as hamburger (conceptual)
├── Table horizontal scroll
└── Charts responsive height

Tablet (640px - 1024px)
├── 2-column grid for cards
├── Sidebar visible
├── Table with scroll
└── Charts responsive

Desktop (> 1024px)
├── 4-column grid for cards
├── Fixed sidebar (264px)
├── Full table display
└── Charts full responsive
```

---

## ⚙️ State Management Architecture

```
DataProvider (Wrapper)
    │
    └─────────────────────────────────┐
                                      │
              All Pages Access Here ──┤
              via useData() hook      │
                                      │
    ├─ predictions[]       ◄────────┐ │
    │  (Array of objects)           │ │
    │                               │ │
    ├─ setPredictions()  ◄────────┐ │ │
    │  (Update function)           │ │ │
    │                              │ │ │
    ├─ loading: boolean            │ │ │
    │  (Upload in progress)        │ │ │
    │                              │ │ │
    ├─ setLoading()                │ │ │
    │  (Update function)           │ │ │
    │                              │ │ │
    ├─ error: string | null        │ │ │
    │  (Error message)             │ │ │
    │                              │ │ │
    └─ setError()                  │ │
       (Update function)            │ │
                                    │ │
    Used by:                        │ │
    DashboardPage ────────────────┘ │
    UploadPage ──────────────────────┘
    PredictionsPage
    AnalyticsPage
```

---

## 🔄 API Request/Response Cycle

```
┌─────────────────────────┐
│ Frontend: UploadPage    │
└─────────────────────────┘
           │
           │ POST /predict
           │ multipart/form-data
           │ file: sample_data.csv
           │
           ▼
┌─────────────────────────┐
│ Backend: FastAPI Server │
│ localhost:8000          │
└─────────────────────────┘
           │
           │ Read CSV
           │ Parse data
           │ Run XGBoost model
           │ Generate predictions
           │
           ▼
┌─────────────────────────┐
│ Response JSON:          │
│ {                       │
│   "predictions": [      │
│     {                   │
│       "customer_id": "..  
│       "age": 35,        │
│       "churn_pred": 0   │
│     },                  │
│     ...                 │
│   ]                     │
│ }                       │
└─────────────────────────┘
           │
           ▼
┌─────────────────────────┐
│ Frontend: Receive       │
│ Store in DataContext    │
│ Show success message    │
└─────────────────────────┘
           │
           ▼
┌─────────────────────────┐
│ All pages can now see   │
│ predictions via useData │
└─────────────────────────┘
```

---

## 🎨 Styling Strategy

```
Tailwind CSS Utility-First Approach

Component Example:
┌────────────────────────────────────────────┐
│ bg-white           (white background)       │
│ rounded-lg         (rounded corners)        │
│ shadow-md          (drop shadow)            │
│ p-6                (padding)                │
│ border-slate-200   (light gray border)      │
│ hover:bg-slate-50  (hover effect)           │
└────────────────────────────────────────────┘

Custom Classes Defined:
┌────────────────────────────────────────────┐
│ .btn-primary      → px-4 py-2 bg-blue-600  │
│ .btn-secondary    → px-4 py-2 bg-slate-200│
│ .card             → white rounded shadow   │
│ .input-field      → styled form inputs     │
└────────────────────────────────────────────┘

Consistency Across App:
- Same colors everywhere
- Consistent spacing
- Responsive grids
- Mobile-first design
```

---

**Visual Guide Complete!**

For more details, see:
- PROJECT_DOCUMENTATION.md
- STRUCTURE.md
- README.md
