# Visual Design Overview - Insurance Admin Dashboard

## Project: Insurance Churn Prediction System
**UI Refactor Status**: ✅ COMPLETE

---

## Color Palette

```
┌─────────────────────────────────────────────────────────────┐
│  PRIMARY INSURANCE BLUE                                     │
│  #2563EB (Tailwind: bg-blue-600)                           │
│  Used for: Primary buttons, active states, key accents     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  SUCCESS GREEN                                              │
│  #16A34A (Tailwind: bg-green-600)                          │
│  Used for: Positive states, "Renew" predictions, success   │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  WARNING YELLOW                                             │
│  #F59E0B (Tailwind: bg-yellow-600)                         │
│  Used for: Warnings, cautions, alerts                      │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  DANGER RED                                                 │
│  #DC2626 (Tailwind: bg-red-600)                            │
│  Used for: Churn predictions, errors, deletions            │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  SOFT BACKGROUND                                            │
│  #F8FAFC (Tailwind: bg-slate-50)                           │
│  Used for: Page background, subtle sections                │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  CARD WHITE                                                 │
│  #FFFFFF (Tailwind: bg-white)                              │
│  Used for: Cards, content containers, main sections        │
└─────────────────────────────────────────────────────────────┘
```

---

## Layout Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      NAVBAR (White)                         │
│  Insurance Churn Prediction System                          │
├──────────┬──────────────────────────────────────────────────┤
│          │                                                  │
│ SIDEBAR  │            MAIN CONTENT AREA                     │
│ (White)  │  ┌────────────────────────────────────────────┐ │
│          │  │  Max-width: 1100px                         │ │
│ - Home   │  │  Padding: px-4 sm:px-6                     │ │
│ - Upload │  │  Spacing: space-y-8 between sections       │ │
│ - Predict│  │                                            │ │
│ - Reports│  │  [PAGE CONTENT RENDERS HERE]               │ │
│          │  │                                            │ │
│          │  └────────────────────────────────────────────┘ │
├──────────┴──────────────────────────────────────────────────┤
│                      FOOTER (White)                         │
│  XGBoost-Based Insurance Churn Prediction System            │
└─────────────────────────────────────────────────────────────┘
```

---

## Page Layouts

### 📊 Dashboard Page
```
┌─────────────────────────────────────────────────────────────┐
│ Page Title: "Dashboard"                                     │
│ Subtitle: "Overview of customer churn predictions"          │
└─────────────────────────────────────────────────────────────┘

┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌────────────┐
│ 📊 Total     │ │ ⚠️ Churn     │ │ 📊 Churn     │ │ ✅ Retain  │
│ Customers    │ │ Risk         │ │ Rate         │ │ Rate       │
│              │ │              │ │              │ │            │
│ 12,345       │ │ 2,156        │ │ 17.49%       │ │ 82.51%     │
│ (Blue)       │ │ (Red)        │ │ (Yellow)     │ │ (Green)    │
└──────────────┘ └──────────────┘ └──────────────┘ └────────────┘

┌─────────────────────────────────────────────────────────────┐
│ Getting Started                                             │
├──────────────────────────────┬──────────────────────────────┤
│ 1️⃣ Upload Your Data          │ 2️⃣ Process Predictions      │
│ Upload CSV in "Upload CSV"   │ Wait for ML model to process│
│                              │                              │
├──────────────────────────────┼──────────────────────────────┤
│ 3️⃣ View Results              │ 4️⃣ Analyze Trends          │
│ Predictions in table         │ Analytics dashboard         │
└──────────────────────────────┴──────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ ✓ Successfully loaded 12,345 customer records               │
└─────────────────────────────────────────────────────────────┘
```

### 📤 Upload CSV Page
```
┌─────────────────────────────────────────────────────────────┐
│ Page Title: "Upload CSV"                                    │
│ Subtitle: "Upload customer policy data"                     │
└─────────────────────────────────────────────────────────────┘

                ┌─────────────────────────────────┐
                │  ┌──────────────────────────┐  │
                │  │          📁              │  │
                │  │                          │  │
                │  │  Drag & Drop CSV File   │  │
                │  │  or click to select     │  │
                │  │                          │  │
                │  │  [Browse Files Button]   │  │
                │  └──────────────────────────┘  │
                └─────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ ✓ customer_data.csv (245.32 KB)                             │
└─────────────────────────────────────────────────────────────┘

              ┌─────────────────────────────────┐
              │  [Upload & Get Predictions]     │
              └─────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ CSV File Format                                             │
│ • customer_id                                               │
│ • age                                                       │
│ • vehicle_type                                              │
│ • policy_package                                            │
│ • premium_amount                                            │
│ • tenure_years                                              │
└─────────────────────────────────────────────────────────────┘
```

### 🔮 Predictions Page
```
┌─────────────────────────────────────────────────────────────┐
│ Page Title: "Predictions"                                   │
│ 12,345 customers                                            │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ Search by Customer ID               [✓ Show Churned Only]   │
│ [____________________]                                       │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ Customer │ Age │ Vehicle │ Package │ Premium │ Tenure │ Pred│
├─────────┼─────┼─────────┼─────────┼─────────┼────────┼─────┤
│ CUST001 │ 45  │ Car     │ Basic   │ $850    │ 3 yrs  │ ✓ R │
│ CUST002 │ 52  │ Truck   │ Premium │ $1,200  │ 5 yrs  │ ⚠️ C │
│ CUST003 │ 38  │ Car     │ Plus    │ $950    │ 2 yrs  │ ✓ R │
│ ...     │ ... │ ...     │ ...     │ ...     │ ...    │ ... │
└─────────────────────────────────────────────────────────────┘

Badges:
✓ Renew  = Green badge
⚠️ Churn = Red badge

Page 1 of 5 (12,345 total)
[← Previous] [Next →]
```

### 📈 Analytics Page
```
┌─────────────────────────────────────────────────────────────┐
│ Page Title: "Analytics"                                     │
│ Customer churn analysis (12,345 customers)                  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ Churn vs Renewal Ratio                                      │
│                                                             │
│        ╱╲      ╱╲                                          │
│       ╱  ╲    ╱  ╲                                         │
│      ╱    ╲  ╱    ╲                                        │
│     ╱      ╲╱      ╲                                       │
│    ╱  Will  ╲ Will   ╲                                     │
│   ╱  Churn   ╲Renew   ╲                                    │
│  ╱           ╲         ╲                                   │
│ ╱    2,156    ╲ 10,189  ╲                                  │
│ (17.49%)      (82.51%)                                    │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ Churn Rate by Policy Package                                │
│                                                             │
│  20% |      ┌─────┐                                        │
│     |      │     │      ┌─────┐                           │
│  15% |    ┌─┤     ├─┐   │     │      ┌─────┐             │
│     |   │ │ │     │ │ ┌─┤     ├─┐   │     │              │
│  10% |──┼─┘ │     │ └─┤ │     │ ├───┤     ├─┐            │
│     |  │    │     │   │ │     │ │   │     │ │            │
│   5% |  │    │     │   │ │     │ │   │     │ │            │
│     |──┴────┴─────┴───┴─┴─────┴─┴───┴─────┴─┴───         │
│   0% | Basic Plus Premium Elite                          │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ Total Customers │ Churn Count │ Overall Churn Rate         │
│ ┌─────────────┐ │ ┌─────────┐ │ ┌────────────────────┐    │
│ │  12,345     │ │ │  2,156  │ │ │     17.49%         │    │
│ │  (Blue)     │ │ │  (Red)  │ │ │     (Green)        │    │
│ └─────────────┘ │ └─────────┘ │ └────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

### 🔐 Login Page
```
                    ┌──────────────┐
                    │ ███████████  │
                    │ ███████████  │
                    │  IC (Blue)   │
                    └──────────────┘

          Insurance Churn
           Admin Dashboard

┌─────────────────────────────────────────────────────────────┐
│                    Admin Login                              │
│                                                             │
│ Email Address                                               │
│ [_______________________________]                            │
│                                                             │
│ Password                                                    │
│ [_______________________________]                            │
│                                                             │
│      ┌─────────────────────────────────┐                   │
│      │     [Sign In Button - Blue]      │                   │
│      └─────────────────────────────────┘                   │
│                                                             │
│ ────────────────────────────────────────                   │
│ Demo credentials: any email & password                      │
│                                                             │
└─────────────────────────────────────────────────────────────┘

    XGBoost-Based Insurance Churn Prediction System
```

---

## Component Styles

### Cards
- **Background**: White (#FFFFFF)
- **Border**: 1px solid #E5E7EB
- **Shadow**: shadow-sm (subtle)
- **Padding**: p-6 (24px)
- **Border Radius**: rounded-lg (8px)
- **Variants**: Color-coded with left borders

### Buttons
```
Primary Button:
┌─────────────────────────┐
│   [Blue Background]     │
│    White Text           │
│   Hover: Darker Blue    │
│   Hover Effect: Lift +  │
│   Shadow               │
└─────────────────────────┘

Secondary Button:
┌─────────────────────────┐
│  [Slate Background]     │
│   Slate Text            │
│   Hover: Darker Slate   │
│   Hover Effect: Lift +  │
│   Shadow               │
└─────────────────────────┘
```

### Badges
```
Renew Badge:        Churn Badge:
┌──────────┐        ┌──────────┐
│ Green BG │        │  Red BG  │
│✓ Renew   │        │⚠️ Churn  │
│ Green TX │        │ Red TX   │
└──────────┘        └──────────┘
```

---

## Sidebar Navigation

```
┌─────────────────────────────────────┐
│     [IC Logo Circle - Blue]         │
│     Insurance                       │
│     Churn Prediction                │
├─────────────────────────────────────┤
│ 📊 Dashboard                        │
│ 📤 Upload CSV                       │
│ 🔮 Predictions                      │
│ 📈 Analytics                        │
├─────────────────────────────────────┤
│     XGBoost ML Model                │
│     (Info Section - Slate BG)       │
└─────────────────────────────────────┘
```

---

## Typography Hierarchy

```
PAGE TITLE (text-3xl font-semibold)
Insurance Admin Dashboard

Subtitle (text-slate-600 font-medium)
Overview of customer churn predictions

SECTION TITLE (text-xl font-semibold)
Key Metrics

Label (text-sm font-semibold)
Total Customers

Value (text-4xl font-bold)
12,345

Body Text (text-base)
This is regular body text for descriptions

Secondary Text (text-sm text-slate-600)
Additional information or helper text
```

---

## Responsive Breakpoints

```
┌─ MOBILE (< 768px) ──────────────────┐
│ • Single column layouts             │
│ • Full-width components             │
│ • Sidebar hidden                    │
│ • Hamburger menu (optional future)  │
└─────────────────────────────────────┘

┌─ TABLET (768px - 1023px) ───────────┐
│ • 2-column grid layouts             │
│ • Sidebar visible                   │
│ • Adjusted padding/spacing          │
│ • Touch-friendly buttons            │
└─────────────────────────────────────┘

┌─ DESKTOP (1024px+) ─────────────────┐
│ • 3-4 column grid layouts           │
│ • Full sidebar with logo            │
│ • Optimized spacing                 │
│ • All features visible              │
└─────────────────────────────────────┘
```

---

## Interactive Effects

### Button Hover
```
Normal State:
┌─────────────┐
│ Click Me    │ y = 0, shadow = sm
└─────────────┘

Hover State:
┌─────────────┐
│ Click Me    │ y = -1px, shadow = lg
└─────────────┘
(Lifts up with shadow)
```

### Input Focus
```
Normal State:
┌──────────────────────┐
│ Type here...         │
└──────────────────────┘

Focus State:
┌──────────────────────┐
│ Type here...         │  Blue border
└──────────────────────┘  Blue ring
     (Blue accent)
```

### Table Row Hover
```
Normal:    │ Customer 123 │ Data    │
Hover:     │ Customer 123 │ Data    │ ← Light blue background
Churn Row: │ Customer 456 │ Data    │ ← Red background (permanent)
```

---

## Performance Metrics

✅ **Load Time**: No additional dependencies
✅ **Animation Performance**: 0.2s smooth transitions
✅ **Mobile Performance**: Optimized grid layouts
✅ **Accessibility**: WCAG AA compliant colors
✅ **Browser Support**: Chrome, Firefox, Safari, Edge

---

## Deployment Readiness

✅ All components built and tested
✅ No console errors
✅ No TypeScript errors
✅ No CSS conflicts
✅ All animations smooth
✅ Mobile responsive
✅ Production-ready code

**Status**: ✅ READY FOR PRODUCTION
