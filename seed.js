require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Category = require('./models/Category');
const Project = require('./models/Project');

const connectDB = require('./config/db');

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany();
    await Category.deleteMany();
    await Project.deleteMany();

    console.log('Cleared existing data...');

    // Create admin user
    const admin = await User.create({
      name: 'Arpit Patel',
      email: process.env.ADMIN_EMAIL || 'admin@portfolio.com',
      password: process.env.ADMIN_PASSWORD || 'Admin@123',
      role: 'admin',
      title: 'Full Stack Developer',
      bio: 'Passionate full-stack developer specializing in modern web technologies. I love building elegant solutions to complex problems with clean, maintainable code.',
      socialLinks: {
        github: 'https://github.com/arpit',
        linkedin: 'https://linkedin.com/in/arpit',
        twitter: 'https://twitter.com/arpit',
        website: 'https://arpit.dev'
      }
    });

    console.log('Admin user created');

    // Create categories
    const categories = await Category.create([
      {
        name: 'UI/UX Design',
        description: 'Beautiful, user-centric interface designs with glassmorphism effects, colorful gradients, and smooth animations',
        icon: 'palette',
        color: '#8b5cf6',
        order: 1
      },
      {
        name: 'Data & Dashboard',
        description: 'Data visualization dashboards, analytics platforms, and interactive data-driven applications',
        icon: 'bar-chart',
        color: '#06b6d4',
        order: 2
      },
      {
        name: 'Networking & Security',
        description: 'Network monitoring tools, security applications, and dark-themed tech utilities',
        icon: 'shield',
        color: '#10b981',
        order: 3
      }
    ]);

    console.log('Categories created');

    const [uiux, data, networking] = categories;

    // Create 12 projects (4 per category)
    const projects = await Project.create([
      // ---- UI/UX Design Projects (4) ----
      {
        title: 'GlassUI Component Library',
        description: 'A comprehensive React component library featuring glassmorphism design patterns. Includes buttons, cards, modals, navigation bars, and form elements all built with frosted-glass aesthetics. Fully responsive with dark/light mode support and CSS custom properties for easy theming.',
        shortDescription: 'Modern React component library with glassmorphism design, dark/light themes, and 40+ reusable components.',
        category: uiux._id,
        thumbnail: '',
        technologies: ['React', 'TypeScript', 'Storybook', 'CSS Modules', 'Framer Motion'],
        features: ['40+ glassmorphism components', 'Dark/light mode toggle', 'Storybook documentation', 'TypeScript support', 'CSS custom properties theming'],
        liveUrl: 'https://glassui-demo.vercel.app',
        githubUrl: 'https://github.com/arpit/glassui',
        status: 'completed',
        featured: true,
        order: 1
      },
      {
        title: 'Flavour Fusion - Recipe Platform',
        description: 'A visually stunning recipe discovery platform with animated page transitions, parallax scrolling, and a colorful gradient-based design system. Users can browse recipes by cuisine, save favorites, and create meal plans with an intuitive drag-and-drop interface.',
        shortDescription: 'Vibrant recipe discovery app with animated transitions, parallax effects, and meal planning features.',
        category: uiux._id,
        thumbnail: '',
        technologies: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Supabase', 'Cloudinary'],
        features: ['Animated page transitions', 'Parallax scrolling', 'Drag-and-drop meal planner', 'Recipe search & filtering', 'User recipe collections'],
        liveUrl: 'https://flavourfusion.vercel.app',
        githubUrl: 'https://github.com/arpit/flavourfusion',
        status: 'completed',
        featured: true,
        order: 2
      },
      {
        title: 'Eventify - Event Landing Pages',
        description: 'A collection of animated event landing page templates with countdown timers, RSVP forms, and speaker showcases. Built with attention to micro-interactions and scroll-triggered animations for maximum visual impact.',
        shortDescription: 'Animated event landing page templates with countdown timers, RSVP forms, and speaker showcases.',
        category: uiux._id,
        thumbnail: '',
        technologies: ['HTML5', 'SCSS', 'GSAP', 'JavaScript', 'AOS'],
        features: ['Countdown timer widgets', 'Scroll-triggered animations', 'RSVP form with validation', 'Speaker profile cards', '5 unique template designs'],
        liveUrl: 'https://eventify-templates.netlify.app',
        githubUrl: 'https://github.com/arpit/eventify',
        status: 'completed',
        featured: false,
        order: 3
      },
      {
        title: 'Portflow - Portfolio Builder',
        description: 'A no-code portfolio website builder allowing creatives to select from designer-crafted themes and customize layouts. Features live preview editing, custom domain support, and SEO optimization tools.',
        shortDescription: 'No-code portfolio builder with designer themes, live preview editing, and SEO tools.',
        category: uiux._id,
        thumbnail: '',
        technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Cloudinary'],
        features: ['Drag-and-drop editor', '10 designer themes', 'Live preview editing', 'Custom domain support', 'Built-in SEO tools'],
        liveUrl: 'https://portflow.io',
        githubUrl: 'https://github.com/arpit/portflow',
        status: 'in-progress',
        featured: false,
        order: 4
      },

      // ---- Data & Dashboard Projects (4) ----
      {
        title: 'InsightBoard - Analytics Dashboard',
        description: 'A real-time analytics dashboard built with interactive charts, KPI cards, and data tables. Supports multiple data source connections and features a drag-and-drop widget layout system for custom dashboard views.',
        shortDescription: 'Real-time analytics dashboard with interactive charts, KPI widgets, and customizable layouts.',
        category: data._id,
        thumbnail: '',
        technologies: ['React', 'D3.js', 'Chart.js', 'Express', 'PostgreSQL', 'Socket.io'],
        features: ['Real-time data updates via WebSocket', 'Interactive D3.js visualizations', 'Drag-and-drop widget layout', 'CSV/API data import', 'Export reports as PDF'],
        liveUrl: 'https://insightboard-demo.herokuapp.com',
        githubUrl: 'https://github.com/arpit/insightboard',
        status: 'completed',
        featured: true,
        order: 1
      },
      {
        title: 'CryptoTrack - Market Monitor',
        description: 'A cryptocurrency market tracking dashboard displaying real-time prices, historical trends, portfolio performance, and market sentiment indicators. Features candlestick charts and automated price alerts.',
        shortDescription: 'Crypto market tracker with real-time prices, candlestick charts, and portfolio analytics.',
        category: data._id,
        thumbnail: '',
        technologies: ['Vue.js', 'TradingView Widget', 'CoinGecko API', 'Firebase', 'Vuex'],
        features: ['Real-time price tracking', 'TradingView candlestick charts', 'Portfolio performance tracker', 'Price alert notifications', 'Market sentiment indicators'],
        liveUrl: 'https://cryptotrack-app.web.app',
        githubUrl: 'https://github.com/arpit/cryptotrack',
        status: 'completed',
        featured: true,
        order: 2
      },
      {
        title: 'EduMetrics - Student Performance',
        description: 'An educational data visualization platform for tracking student performance metrics. Includes grade distribution charts, attendance heatmaps, progress timelines, and comparative analysis tools for educators.',
        shortDescription: 'Student performance analytics with grade charts, attendance heatmaps, and progress tracking.',
        category: data._id,
        thumbnail: '',
        technologies: ['React', 'Recharts', 'Python', 'FastAPI', 'MySQL'],
        features: ['Grade distribution charts', 'Attendance heatmaps', 'Student progress timelines', 'Class comparison analytics', 'Export to Excel/PDF'],
        liveUrl: 'https://edumetrics-demo.vercel.app',
        githubUrl: 'https://github.com/arpit/edumetrics',
        status: 'completed',
        featured: false,
        order: 3
      },
      {
        title: 'FinLens - Budget Visualizer',
        description: 'A personal finance visualization tool that connects to bank APIs to display spending patterns, budget tracking, and financial goal progress through beautiful interactive charts and graphs.',
        shortDescription: 'Personal finance visualizer with spending patterns, budget tracking, and interactive charts.',
        category: data._id,
        thumbnail: '',
        technologies: ['React', 'Node.js', 'Plaid API', 'MongoDB', 'Recharts'],
        features: ['Bank account integration', 'Spending category breakdown', 'Monthly budget tracking', 'Financial goal progress', 'Transaction search & filter'],
        liveUrl: '',
        githubUrl: 'https://github.com/arpit/finlens',
        status: 'in-progress',
        featured: false,
        order: 4
      },

      // ---- Networking & Security Projects (4) ----
      {
        title: 'NetPulse - Network Monitor',
        description: 'A dark-themed network monitoring dashboard displaying real-time network traffic, device status, bandwidth usage, and alert management. Features an interactive network topology map and packet inspection tools.',
        shortDescription: 'Dark-themed network monitor with real-time traffic analysis, topology maps, and alerts.',
        category: networking._id,
        thumbnail: '',
        technologies: ['React', 'Socket.io', 'Node.js', 'InfluxDB', 'Cytoscape.js'],
        features: ['Real-time traffic monitoring', 'Interactive topology map', 'Bandwidth usage graphs', 'Alert management system', 'Device discovery & status'],
        liveUrl: 'https://netpulse-demo.onrender.com',
        githubUrl: 'https://github.com/arpit/netpulse',
        status: 'completed',
        featured: true,
        order: 1
      },
      {
        title: 'VaultGuard - Password Manager',
        description: 'A secure, encrypted password manager with a sleek dark interface. Features AES-256 encryption, password strength analysis, breach detection alerts, and secure sharing capabilities between team members.',
        shortDescription: 'Encrypted password manager with AES-256, breach detection, and secure team sharing.',
        category: networking._id,
        thumbnail: '',
        technologies: ['React', 'Electron', 'Node.js', 'SQLite', 'Crypto.js'],
        features: ['AES-256 encryption', 'Password strength analyzer', 'Breach detection alerts', 'Secure team sharing', 'Browser extension support'],
        liveUrl: '',
        githubUrl: 'https://github.com/arpit/vaultguard',
        status: 'completed',
        featured: true,
        order: 2
      },
      {
        title: 'PacketScope - Traffic Analyzer',
        description: 'A web-based network packet analyzer providing visual breakdowns of network protocols, traffic patterns, and potential security threats. Includes deep packet inspection and protocol filtering.',
        shortDescription: 'Web-based packet analyzer with protocol visualization, traffic patterns, and threat detection.',
        category: networking._id,
        thumbnail: '',
        technologies: ['Python', 'Flask', 'Scapy', 'React', 'D3.js', 'Redis'],
        features: ['Protocol distribution charts', 'Deep packet inspection', 'Real-time traffic capture', 'Security threat detection', 'PCAP file import/export'],
        liveUrl: 'https://packetscope-demo.herokuapp.com',
        githubUrl: 'https://github.com/arpit/packetscope',
        status: 'completed',
        featured: false,
        order: 3
      },
      {
        title: 'SubnetCalc Pro - IP Calculator',
        description: 'An advanced subnet calculator and network planning tool with visual subnet maps, VLSM support, and IP address management. Features a dark tech interface with animated network visualizations.',
        shortDescription: 'Advanced subnet calculator with visual maps, VLSM support, and IP address management.',
        category: networking._id,
        thumbnail: '',
        technologies: ['Django', 'Python', 'React', 'Claude API', 'PostgreSQL'],
        features: ['IPv4/IPv6 subnet calculation', 'Visual subnet mapping', 'VLSM optimization', 'AI-powered assistance', 'Network diagram export'],
        liveUrl: 'https://subnetcalc-pro.vercel.app',
        githubUrl: 'https://github.com/arpit/subnetcalc-pro',
        status: 'completed',
        featured: false,
        order: 4
      }
    ]);

    console.log(`${projects.length} projects created`);
    console.log('\n--- Seed Complete ---');
    console.log(`Admin login: ${process.env.ADMIN_EMAIL || 'admin@portfolio.com'} / ${process.env.ADMIN_PASSWORD || 'Admin@123'}`);

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedData();
