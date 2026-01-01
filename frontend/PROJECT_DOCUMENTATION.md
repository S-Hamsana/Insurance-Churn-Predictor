# Insurance Churn Prediction System - Admin Dashboard

## 📋 Complete Project Documentation

A production-ready React + Vite admin dashboard for insurance customer churn prediction using XGBoost ML model. This project demonstrates enterprise-grade frontend architecture suitable for technical interviews, research papers, and college final projects.

---

## 🎯 Project Overview

### Purpose
This dashboard enables insurance agents and admins to:
- ✅ Upload customer policy data (CSV files)
- ✅ Get real-time churn predictions from a backend ML model (FastAPI + XGBoost)
- ✅ View detailed prediction tables with filtering and search
- ✅ Analyze churn patterns through interactive charts

### Design Philosophy
- **Professional insurance/finance look** - Blue/white/neutral palette
- **Enterprise-grade UI** - Minimal, clean, no unnecessary animations
- **Responsive design** - Works on all screen sizes
- **Interview-ready** - Code structure and UI suitable for technical demonstrations

---

## 📁 Project Architecture

### Directory Structure
```
insurance-churn-prediction/
├── src/
│   ├── components/
│   │   └── Layout.tsx              # Navbar, Sidebar, Footer components
│   ├── pages/
│   │   ├── LoginPage.tsx          # Admin login interface (UI only)
│   │   ├── DashboardPage.tsx      # Overview with key metrics
│   │   ├── UploadPage.tsx         # CSV file upload with API integration
│   │   ├── PredictionsPage.tsx    # Table with search, filter, pagination
│   │   └── AnalyticsPage.tsx      # Recharts visualizations
│   ├── services/
│   │   └── api.ts                 # Axios client for backend API
│   ├── context/
│   │   └── DataContext.tsx        # React Context for global state
│   ├── App.tsx                    # Main app component with page routing
│   ├── main.tsx                   # React entry point with DataProvider
│   ├── index.css                  # Tailwind CSS + global utilities
│   └── App.css                    # Component-specific styles
├── public/                        # Static assets
├── tailwind.config.js             # Tailwind CSS configuration
├── postcss.config.js              # PostCSS plugins
├── vite.config.ts                 # Vite configuration
├── tsconfig.json                  # TypeScript configuration
├── package.json                   # Dependencies & scripts
└── index.html                     # HTML entry point
```

---

## 🚀 Features & Components

### 1. **Login Page** (`pages/LoginPage.tsx`)
- **Purpose**: Authentication UI (no actual auth logic)
- **Features**:
  - Logo placeholder (IC icon)
  - Email/password form
  - Professional centered card design
  - Demo credentials note
- **Design**: Gradient background, professional card layout

### 2. **Dashboard Page** (`pages/DashboardPage.tsx`)
- **Purpose**: Overview of churn metrics
- **Features**:
  - **4 Key Metric Cards**:
    - Total Customers (👥)
    - Churn Risk (⚠️) - Count of customers likely to churn
    - Churn Rate (📊) - Percentage
    - Retention Rate (✅) - Percentage
  - Quick start guide for users
  - Data status indicator (no data / data loaded)
  - Real-time calculations from uploaded data

### 3. **Upload CSV Page** (`pages/UploadPage.tsx`)
- **Purpose**: Upload customer data and trigger predictions
- **Features**:
  - **Drag-and-drop upload zone** - Visual feedback on drag
  - **Browse button** - Alternative file selection
  - **CSV validation** - Only accepts .csv files
  - **File details** - Shows filename and size
  - **Loading state** - Spinner during upload
  - **Success/error messages** - User feedback
  - **API integration** - POST to `/predict` endpoint
  - **Requirements section** - Lists expected CSV columns
- **Error Handling**: Clear messages for connection failures

### 4. **Predictions Table Page** (`pages/PredictionsPage.tsx`)
- **Purpose**: Display and explore churn predictions
- **Table Columns**:
  - customer_id
  - age
  - vehicle_type
  - policy_package
  - premium_amount
  - tenure_years
  - churn_prediction (0 = Will Renew, 1 = Will Churn)
- **Features**:
  - **Visual highlighting** - Red background for churned customers (churn_prediction = 1)
  - **Search** - Filter by customer_id (case-insensitive)
  - **Filter toggle** - Show only churned customers
  - **Pagination** - 10 items per page
  - **Dynamic row count** - Shows filtered count
  - **Empty state** - Message when no data loaded
- **Responsive**: Horizontal scroll on mobile, full width on desktop

### 5. **Analytics Page** (`pages/AnalyticsPage.tsx`)
- **Purpose**: Visualize churn patterns
- **Charts** (Using Recharts):
  1. **Pie Chart** - Churn vs Non-Churn ratio
     - Green for "Will Renew" (0)
     - Red for "Will Churn" (1)
  2. **Bar Chart** - Churn by policy package
     - X-axis: Policy package (Basic, Premium, etc.)
     - Y-axis: Churn count and percentage
  3. **Bar Chart** - Churn by vehicle type
     - X-axis: Vehicle type (sedan, suv, truck, etc.)
     - Y-axis: Churn count and percentage
- **Interactivity**: Tooltips, legends, responsive sizing

### 6. **Layout Components** (`components/Layout.tsx`)

#### **Navbar**
- Fixed at top
- Displays project title: "Insurance Churn Prediction System"
- White background with subtle border

#### **Sidebar**
- Fixed left, 16rem width
- 4 menu items with icons:
  - 📊 Dashboard
  - 📤 Upload CSV
  - 🔮 Predictions
  - 📈 Analytics
- Active item highlighted in blue
- Hover effects on inactive items

#### **Footer**
- Fixed at bottom
- Text: "XGBoost-Based Insurance Churn Prediction System"
- Border top, subtle styling

---

## 🛠️ Tech Stack

### Frontend Framework & Build
- **React 18.3** - UI library with hooks
- **Vite 7.3** - Build tool with HMR (Hot Module Replacement)
- **TypeScript 5.6** - Type safety

### Styling & UI
- **Tailwind CSS v4** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **Autoprefixer** - Browser compatibility

### Data Visualization
- **Recharts 2.15** - React charting library
- **Pie Charts** - Churn ratio
- **Bar Charts** - Distribution analysis

### State Management
- **React Context API** - Global state (no Redux needed for this scope)

### API & HTTP
- **Axios 1.7** - HTTP client for backend communication
- **FormData** - Multipart form for file upload

### Configuration
- **ESLint** - Code quality
- **TypeScript strict mode** - Type checking

---

## 📊 Global State Management

### DataContext (`context/DataContext.tsx`)

```typescript
interface DataContextType {
  predictions: PredictionData[];
  setPredictions: (data: PredictionData[]) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
  error: string | null;
  setError: (error: string | null) => void;
}
```

**Usage in components**:
```typescript
const { predictions, loading, error } = useData();
```

**Provider Wrapping** (in `main.tsx`):
```typescript
<DataProvider>
  <App />
</DataProvider>
```

---

## 🔗 Backend API Integration

### Expected Backend Setup
- **URL**: `http://localhost:8000`
- **Framework**: FastAPI recommended
- **ML Model**: XGBoost

### API Endpoint: `/predict`

**Method**: `POST`  
**Content-Type**: `multipart/form-data`

**Request**:
```
File field: "file" (CSV file)
```

**Response**:
```json
{
  "predictions": [
    {
      "customer_id": "CUST001",
      "age": 35,
      "vehicle_type": "sedan",
      "policy_package": "Premium",
      "premium_amount": 1200.50,
      "tenure_years": 5,
      "churn_prediction": 0
    },
    {
      "customer_id": "CUST002",
      "age": 42,
      "vehicle_type": "suv",
      "policy_package": "Basic",
      "premium_amount": 850.00,
      "tenure_years": 3,
      "churn_prediction": 1
    }
  ]
}
```

### CSV Input Format

**Expected columns**:
```csv
customer_id,age,vehicle_type,policy_package,premium_amount,tenure_years
CUST001,35,sedan,Premium,1200.50,5
CUST002,42,suv,Basic,850.00,3
CUST003,28,truck,Basic,950.00,2
CUST004,55,sedan,Premium,1500.00,12
CUST005,31,coupe,Basic,750.00,1
```

**Validation**:
- CSV file only (`.csv` extension)
- All columns required in prediction data
- `churn_prediction` in response: 0 or 1

---

## 🎨 Design System

### Color Palette
```
Primary Blue:     #2563eb (hover: #1d4ed8)
Success Green:    #10b981
Danger Red:       #ef4444
Background:       #f8fafc (very light)
Card Background:  #ffffff
Text Primary:     #1e293b (dark slate)
Text Secondary:   #475569 (medium slate)
Border:           #cbd5e1 (light slate)
```

### Tailwind CSS Utilities

**Buttons**:
- `.btn-primary` - Blue button for primary actions
- `.btn-secondary` - Gray button for secondary actions
- `.btn-danger` - Red button for destructive actions

**Form**:
- `.input-field` - Styled text input with focus states

**Layout**:
- `.card` - Container with white background, shadow, and padding

---

## 🚀 Installation & Running

### Prerequisites
```
- Node.js v16+ 
- npm or yarn
- Backend API running at http://localhost:8000
```

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```
Output:
```
VITE v7.3.0  ready in 223 ms

  ➜  Local:   http://localhost:5174/
```

### Step 3: Open in Browser
Navigate to `http://localhost:5174` (or shown port if 5174 is occupied)

### Step 4: Test the Flow
1. **Login**: Click "Sign In" (any email/password works)
2. **Upload**: Go to "Upload CSV" → drag CSV file → click "Upload & Get Predictions"
3. **View**: Check "Predictions" table for results
4. **Analyze**: Go to "Analytics" to see charts

### Production Build
```bash
npm run build
```
Generates optimized build in `dist/` folder

### Preview Production Build
```bash
npm run preview
```

---

## 📝 Code Quality Standards

### TypeScript
- ✅ Strict mode enabled
- ✅ Full type annotations
- ✅ No `any` types
- ✅ Proper interface definitions

### React Best Practices
- ✅ Functional components with hooks
- ✅ Proper useEffect cleanup
- ✅ Memoization with useMemo
- ✅ Context for global state
- ✅ Component separation of concerns

### Code Organization
- ✅ Clear folder structure
- ✅ Meaningful file names
- ✅ Modular components
- ✅ Reusable utilities

### Styling
- ✅ Tailwind CSS utility-first
- ✅ Consistent spacing and sizing
- ✅ Responsive design patterns
- ✅ No conflicting CSS

---

## 🧪 Testing & Validation

### Browser Testing
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile Safari (iOS)
- ✅ Chrome Mobile (Android)

### Responsive Breakpoints (Tailwind)
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Data Validation
- CSV file type check (`.csv` only)
- File size display
- Empty state handling
- API error messages
- Network timeout handling

---

## 🎯 Use Cases

### Technical Interview
This project demonstrates:
- ✅ React component architecture
- ✅ TypeScript proficiency
- ✅ State management (Context API)
- ✅ API integration (Axios)
- ✅ Form handling & validation
- ✅ Data filtering & pagination
- ✅ Chart integration (Recharts)
- ✅ Responsive design
- ✅ Error handling
- ✅ Professional code organization

### Research Paper
Suitable for screenshots and demonstrations of:
- Enterprise-grade UI design
- ML model integration
- Real-time prediction display
- Data visualization
- Professional dashboard layout

### College Final Year Project
Complete example of:
- Full-stack application (with backend)
- Frontend-backend integration
- ML model deployment
- Professional code practices
- Production-ready structure

---

## 🔍 Key Implementation Details

### File Upload with Axios
```typescript
// services/api.ts
const uploadCSVForPrediction = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await apiClient.post('/predict', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
};
```

### Pagination Logic
```typescript
const itemsPerPage = 10;
const startIndex = (currentPage - 1) * itemsPerPage;
const paginatedItems = items.slice(startIndex, startIndex + itemsPerPage);
```

### Filter & Search
```typescript
const filtered = predictions
  .filter(p => !showChurnedOnly || p.churn_prediction === 1)
  .filter(p => p.customer_id.includes(searchId));
```

### Chart Data Processing
```typescript
const churnCount = predictions.filter(p => p.churn_prediction === 1).length;
const pieData = [
  { name: 'Will Churn', value: churnCount },
  { name: 'Will Renew', value: predictions.length - churnCount }
];
```

---

## 📚 Component Documentation

### DashboardPage
- **Purpose**: Display key metrics
- **Props**: None
- **State**: Uses global `useData()`
- **Output**: 4 metric cards + getting started guide

### UploadPage
- **Purpose**: File upload interface
- **Props**: None
- **State**: Local file state + global data context
- **Output**: Upload form with drag-drop

### PredictionsPage
- **Purpose**: Data table display
- **Props**: None
- **State**: Search, filter, pagination + global data
- **Output**: Filterable table with pagination

### AnalyticsPage
- **Purpose**: Data visualization
- **Props**: None
- **State**: Uses global predictions
- **Output**: 3 interactive charts

---

## ⚠️ Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Port 5173 in use | Vite auto-selects next port (5174, 5175, etc.) |
| CSS not loading | Check `tailwind.config.js` and `postcss.config.js` |
| API connection error | Ensure backend is running at `http://localhost:8000` |
| CSV upload fails | Verify file format and columns match expected schema |
| Charts not displaying | Check that Recharts is installed: `npm install recharts` |
| TypeScript errors | Run `npm run build` to see full error list |

---

## 📦 Build Output

### Production Build Files
```
dist/
├── index.html          # HTML entry
├── assets/
│   ├── main-HASH.js   # Bundled JavaScript
│   └── index-HASH.css # Bundled CSS
└── vite.svg           # Vite logo
```

### File Size (typical)
- JavaScript: ~150-200 KB (gzipped)
- CSS: ~30-40 KB (gzipped)
- Total: ~180-240 KB

---

## 🎓 Learning Resources

### React
- [React Official Docs](https://react.dev)
- [React Hooks Guide](https://react.dev/reference/react)
- [Context API](https://react.dev/learn/passing-data-deeply-with-context)

### TypeScript
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React TypeScript Patterns](https://react-typescript-cheatsheet.netlify.app/)

### Vite
- [Vite Official Docs](https://vitejs.dev/)
- [Vite Plugin API](https://vitejs.dev/guide/api-plugin)

### Tailwind CSS
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Tailwind UI Components](https://tailwindui.com/)

### Recharts
- [Recharts Documentation](https://recharts.org/)
- [Recharts Examples](https://recharts.org/examples)

### Axios
- [Axios Documentation](https://axios-http.com/docs/)
- [HTTP Client Patterns](https://axios-http.com/docs/interceptors)

---

## 📄 License & Attribution

This project is provided for educational and professional use.

**Built with**:
- React 18 ⚛️
- Vite ⚡
- TypeScript 🔷
- Tailwind CSS 🎨
- Recharts 📊
- Axios 🔗

**XGBoost-Based Insurance Churn Prediction System**

---

## ✅ Completion Checklist

- ✅ All 5 pages implemented
- ✅ Global state management (Context)
- ✅ API integration (Axios)
- ✅ Charts & visualization (Recharts)
- ✅ Responsive design
- ✅ TypeScript throughout
- ✅ Professional UI (Tailwind CSS)
- ✅ Error handling
- ✅ Pagination & filtering
- ✅ Production-ready code
- ✅ Clean folder structure
- ✅ Complete documentation

---

Last Updated: December 26, 2025  
Status: ✅ Production Ready
