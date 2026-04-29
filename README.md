# Sales Dashboard (Next.js 15 + Atomic Design)

A simple sales dashboard built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Recharts**.  
The app shows yearly sales for **2022, 2023, and 2024** with mock data and supports chart switching and filtering.

## Business Use Case

This dashboard simulates a company's internal analytics tool used by management to:

- Track yearly sales performance
- Identify growth trends
- Filter high-performing years
- Compare data visually across different chart formats

The architecture is designed to scale with real APIs and backend systems.

## What I built

- Atomic component structure:
  - `atoms`: reusable UI primitives (`Button`, `Input`, `Card`)
  - `molecules`: combined controls/charts (`SalesChart`, `ChartTypeSwitcher`, `SalesThresholdInput`, `SalesKpiCards`)
  - `organisms`: page-level section (`DashboardLayout`, `SalesDashboard`)
- Dashboard page at `/dashboard`
- Sales visualizations:
  - Bar chart
  - Line chart
  - Pie chart
- Threshold filter input:
  - Users can set minimum sales to filter displayed years
- API-ready architecture:
  - `GET /api/sales` serves sales-ready business records
  - Route integrates external source (`dummyjson`) and maps it to yearly sales/profit/region data
  - Client service (`salesService.ts`) fetches API data with local fallback

## Data source note

Primary data flow uses an external endpoint:
- `https://dummyjson.com/products`

The API route maps product-level values into annual sales summaries (`2022`, `2023`, `2024`) with:
- `sales`
- `profit`
- `region`

If the external API is unavailable, the app automatically falls back to local mock business data in `src/data/salesData.ts`.

## Project structure

`src/components/atoms/*` - basic UI building blocks  
`src/components/molecules/*` - composed UI units  
`src/components/organisms/*` - section-level dashboard containers  
`src/app/dashboard/page.tsx` - dashboard route entry  
`src/app/api/sales/route.ts` - external API mapping + fallback endpoint  
`src/services/salesService.ts` - API integration layer  
`src/data/salesData.ts` - mock sales dataset

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run development server:
   ```bash
   npm run dev
   ```
3. Open:
   [http://localhost:3000/dashboard](http://localhost:3000/dashboard)

## How to customize

- Change data:
  - Update `src/data/salesData.ts`
- Integrate another real API:
  - Replace external source mapping in `src/app/api/sales/route.ts`
- Add new chart types:
  - Extend `ChartType` in `src/components/molecules/ChartTypeSwitcher.tsx`
  - Render the new chart in `src/components/molecules/SalesChart.tsx`

## Future enhancements included in architecture

- Custom filter input (implemented)
- API integration ready (implemented with mock endpoint + service)
- Multiple chart types (implemented: bar, line, pie)
