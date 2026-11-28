import type { Project } from '../types/portfolio'
import { assetPath } from './assets'

export const projects: Project[] = [
  // ==========================================
  // PROJECT 1 — ALGORITHM VISUALIZER STUDIO
  // ==========================================
  {
    id: 'algorithm-visualizer-studio',
    title: 'Algorithm Visualizer Studio',
    tagline: 'C# Windows Forms Sorting & BFS Pathfinding Desktop App',
    shortDescription:
      'A 2nd-year C# desktop app that visualizes Insertion Sort, Merge Sort, and BFS grid pathfinding step by step.',
    role: 'Desktop Appplication Development',
    year: '2026',
    status: 'featured',
    tech: ['C#', '.NET Framework 4.7.2', 'Windows Forms', 'GDI+ Graphics', 'Visual Studio'],
    accentColor: '#38bdf8',
    coverImage: assetPath('images/projects/algorithm-visualizer/cover.png'),
    githubUrl: 'https://github.com/Sandeepathisath/AlgorithmVisualizer',
    liveUrl: '',
    details: {
      overview:
        'Algorithm Visualizer Studio is a desktop app I built during my 2nd year studying C# to see how classic algorithms work step by step. Building on my own C# knowledge with AI assistance along the way, I later worked with Gemini 4 Hydrogen to redesign the layout and turn an early prototype into a clean desktop application.',
      problem:
        'Reading sorting or pathfinding algorithms only from static code makes it harder to see how values swap, how Merge Sort uses a temporary buffer, or how Breadth-First Search spreads around walls on a grid.',
      solution:
        'I built the app using C#, .NET Framework 4.7.2, Windows Forms, and custom GDI+ (System.Drawing) graphics in Visual Studio with no external UI libraries. It animates each step alongside live counters, matching code line highlights, Dark and Light themes (shown in the screenshots below), keyboard shortcuts, pop-out windows, and saved settings.',
      highlights: [
        {
          label: 'Project Type',
          value: '2nd-Year C# Learning Project',
        },
        {
          label: 'How It Was Built',
          value:
            'Built using my own C# knowledge with AI assistance along the way, then redesigned and expanded with Gemini 4 Hydrogen.',
        },
        {
          label: 'Themes & Modes',
          value:
            'Includes Dark Mode and Light Mode (examples shown below), keyboard shortcuts, pop-out windows, and saved settings.',
        },
        {
          label: 'Built With',
          value:
            'C#, .NET Framework 4.7.2, Windows Forms, and custom GDI+ graphics in Visual Studio (no external UI libraries).',
        },
      ],
      videoUrl: 'https://drive.google.com/file/d/15eKL-q89sxrHDXLs7SzUUyPWhOXzwAVb/view?usp=sharing',
      videoTitle: 'Walkthrough Demo: Sorting Lab & Pathfinding Studio',
      videoPoster: assetPath('images/projects/algorithm-visualizer/sorting-dark.png'),
      features: [
        'Sorting Lab: Watch Insertion Sort and Merge Sort organize bars step by step with random, nearly sorted, reversed, or few-unique data, live size and speed sliders, pause/step controls, and exact-array replay.',
        'Buffer & Code Trace: Highlights which bars are being compared or swapped, displays Merge Sort’s temporary buffer at the bottom, counts comparisons and steps, and highlights the active line of code as it runs.',
        'Pathfinding Lab: Draw walls directly on the grid with your mouse, drag the Start and Target points anywhere, generate random walls or solvable mazes in one click, and watch BFS expand wave by wave until showing the shortest path.',
        'Dark & Light Modes: Switch easily between Dark Mode and Light Mode (examples shown in Screenshots), use keyboard shortcuts, open pop-out windows, and keep your last settings automatically.',
      ],
      gallery: [
        {
          src: assetPath('images/projects/algorithm-visualizer/sorting-dark.png'),
          badge: 'Dark Mode',
          caption: 'Sorting Lab (Dark Mode): Insertion Sort bars, live counters, and code trace',
        },
        {
          src: assetPath('images/projects/algorithm-visualizer/pathfinding-dark.png'),
          badge: 'Dark Mode',
          caption: 'Pathfinding Lab (Dark Mode): BFS wave expansion and show shortest path',
        },
        {
          src: assetPath('images/projects/algorithm-visualizer/sorting-light.png'),
          badge: 'Light Mode',
          caption: 'Sorting Lab (Light Mode): Completed bar sorting run with final summary stats',
        },
        {
          src: assetPath('images/projects/algorithm-visualizer/pathfinding-light.png'),
          badge: 'Light Mode',
          caption: 'Pathfinding Lab (Light Mode): Custom maze walls and active BFS wave',
        },
      ],
    },
  },

  // ==========================================
  // PROJECT 2 — ROUTEX
  // ==========================================
  {
    id: 'routex',
    title: 'RouteX',
    tagline: 'Delivery Management and Sales Forecasting System',
    shortDescription:
      'A multi-platform logistics and pharmacy restocking system combining an Electron admin center, a Flutter mobile app, ESP32 GPS telemetry, Cloudflare edge services, OR-Tools routing, and XGBoost demand forecasting.',
    role: 'Full-Stack Developer & System Analyst',
    year: '2026',
    status: 'featured',
    tech: [
      'Electron',
      'React',
      'TypeScript',
      'Vite',
      'Flutter',
      'Cloudflare Workers',
      'Cloudflare D1',
      'Python',
      'FastAPI',
      'Google OR-Tools',
      'XGBoost',
      'ESP32',
    ],
    accentColor: '#14b8a6',
    coverImage: assetPath('images/projects/routex/cover.png'),
    githubUrl: '',
    liveUrl: '',
    details: {
      overview:
        'RouteX is a university Computer Science group project built at the University of Kelaniya by me (Thisath K.S) together with teammates Mendis R.S.R, Dinuka W.M.C, Rubasinghe L, and Salik M.R.M. We created a unified logistics platform to help pharmacy distributors plan delivery stops, monitor trucks live, handle roadside breakdowns, and forecast stock demand. In the project walkthrough, widescreen frames show the desktop Admin Panel (dispatch, live fleet maps, route planning, breakdown reassignment, and ML sales forecasting), while portrait phone screens show the Flutter mobile app used by shop owners and delivery drivers.',
      problem:
        'Many small and mid-sized distributors plan delivery routes by hand, lack live visibility once trucks leave the warehouse, struggle to reassign stops quickly after a breakdown, and rely on guesswork instead of sales trends when restocking fast-moving medicines.',
      solution:
        'We split the system into a Windows Electron workstation for administrators, a single Flutter codebase for both drivers and shop owners, ESP32-C3 vehicle hardware streaming NMEA GPS and stock data over Bluetooth (BLE), a serverless Cloudflare Workers, Durable Objects, Queues, and D1 SQLite backend, and a Python FastAPI microservice running Google OR-Tools and XGBoost.',
      highlights: [
        {
          label: 'Project Type & Team',
          value:
            'University of Kelaniya CS group project. My work covered requirements analysis and full-stack development alongside teammates Mendis R.S.R (mobile UI/UX), Dinuka W.M.C (ML forecasting & mobile), Rubasinghe L (full-stack & ML), and Salik M.R.M (full-stack & testing).',
        },
        {
          label: 'Walkthrough Video Layout',
          value:
            'Widescreen screens capture the desktop Admin Panel (fleet maps, OR-Tools routing, breakdown dispatch, and forecasting), while portrait screens show the Drivers and Shop Owners Mobile App workflows.',
        },
        {
          label: 'Routing & Live Telemetry',
          value:
            'Google OR-Tools solves multi-stop capacity routes (kg and m3) within 5 seconds. Every 3 seconds, ESP32 GPS telemetry syncs via Flutter BLE to Cloudflare Durable Objects and flushes in batches through Cloudflare Queues into D1.',
        },
        {
          label: 'Forecasting Results',
          value:
            'Hybrid XGBoost and 90-day ABC segmentation across 23 mapped pharmacy SKUs (with a 1.07x buffer for Class A/B items and 2x historical clamping for Class C items), reaching R2 = 0.8710, 18.82% wMAPE, 92.16 MAE, and 515.07 RMSE.',
        },
      ],
      videoUrl: 'https://drive.google.com/file/d/1XZK2cqI4YBBbBJRgaASbHTt65pWsk4mO/view?usp=sharing',
      videoTitle: 'Walkthrough Demo: Admin Panel (Widescreen) & Mobile App (Portrait)',
      videoPoster: assetPath('images/projects/routex/poster.png'),
      features: [
        'Admin Operations Dashboard (Desktop): Track daily routes, active drivers, delivery completion rates, approved orders, and urgent SKU restock summaries in one workspace.',
        'Capacitated Route Planning (Google OR-Tools): Solve multi-stop delivery sequences using PATH_CHEAPEST_ARC and GUIDED_LOCAL_SEARCH with Haversine distances, truck weight (kg) and volume (m3) caps, and a 5-second timeout.',
        'Live Fleet Map & ESP32 Telemetry: Vehicles stream NMEA GPS data over Bluetooth (BLE) from an ESP32 module to the Flutter driver app, buffering live coordinates in Cloudflare Durable Objects with 3-second polling and async Queue writes to D1.',
        'Breakdown Recovery Dispatch: Drivers report faults in one tap on mobile, triggering a live breakdown alert on the desktop Admin Panel so dispatchers can reassign remaining stops and hand over cargo to another active driver.',
        'Dual-Role Mobile App (Flutter): Shop owners browse live warehouse inventory, check total order weights, and send restock orders, while drivers sync with onboard telemetry, follow turn-by-turn routes, and mark deliveries.',
        'ML Demand Forecasting (XGBoost + ABC): Seven-day SKU predictions classify inventory into Class A, B, and C tiers, surface urgency levels, and calculate recommended restock quantities.',
      ],
      gallery: [
        {
          src: assetPath('images/projects/routex/01-admin-dashboard.png'),
          badge: 'Admin Panel (Desktop)',
          caption:
            'Operations dashboard tracking daily routes, active drivers, and weekly delivery completion rates.',
        },
        {
          src: assetPath('images/projects/routex/02-admin-live-tracking.png'),
          badge: 'Admin Panel (Desktop)',
          caption:
            'Real-time fleet tracking map displaying live truck markers and numbered pharmacy stops.',
        },
        {
          src: assetPath('images/projects/routex/03-admin-route-planning.png'),
          badge: 'Admin Panel (Desktop)',
          caption:
            'Multi-stop route editor and driver assignment powered by the Google OR-Tools solver.',
        },
        {
          src: assetPath('images/projects/routex/04-admin-breakdown-dispatch.png'),
          badge: 'Admin Panel (Desktop)',
          caption:
            'Live vehicle breakdown alert and relief driver dispatch reassignment workflow.',
        },
        {
          src: assetPath('images/projects/routex/05-admin-ml-forecasting.png'),
          badge: 'Admin Panel (Desktop)',
          caption:
            'Seven-day SKU demand predictions, recommended restock quantities, and urgency filters.',
        },
        {
          src: assetPath('images/projects/routex/06-mobile-shop-order.png'),
          badge: 'Shop Owners View (Mobile)',
          caption:
            'Retail shop owners browse warehouse stock, verify total order weight, and submit restock requests.',
        },
        {
          src: assetPath('images/projects/routex/07-mobile-driver-route.png'),
          badge: 'Drivers View (Mobile)',
          caption:
            'Delivery drivers follow optimized stop sequences, sync with ESP32 truck telemetry, and report breakdowns.',
        },
      ],
    },
  },

  // ==========================================
  // SLOT 3 — CURRENTLY BUILDING / NEXT BUILD
  // ==========================================
  {
    id: 'currently-building',
    title: 'In Progress / Next Build',
    tagline: 'Currently Building',
    shortDescription:
      'A dedicated slot showing what you are actively learning and building right now—keeps your portfolio feeling active.',
    role: 'Active Experiment',
    year: '2026',
    status: 'building',
    tech: ['Three.js', 'React Three Fiber', 'TypeScript', 'Linux'],
    accentColor: '#34d399',
    coverImage: undefined,
    details: {
      overview:
        'Use this slot to share a work-in-progress idea, university research project, or new technology you are exploring.',
      problem:
        'What skill or technical goal are you pushing yourself to master with this build?',
      solution: 'Share your current roadmap and what milestones are coming next.',
      features: [
        'Milestone 1: Core prototype in progress',
        'Milestone 2: Architecture & performance tuning',
      ],
      gallery: [],
    },
  },
]

void assetPath
