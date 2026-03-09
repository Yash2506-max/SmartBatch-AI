## Packages
papaparse | CSV parsing on the frontend for dataset uploads
@types/papaparse | TypeScript definitions for papaparse
framer-motion | Animations and page transitions
recharts | Beautiful data visualization charts
lucide-react | Icons

## Notes
Tailwind Config - extend fontFamily:
fontFamily: {
  sans: ["var(--font-sans)"],
  display: ["var(--font-display)"],
}
API Endpoints expect cookie-based auth via credentials: "include"
CSV upload requires parsing on client before sending to /api/datasets
