import type { Project, ProjectCardData } from "@/types/project";

// Replace with the real repository URL for each project. Until then the links
// point to GitHub's home page rather than to a guessed or unrelated repository.
const GITHUB_PLACEHOLDER = "https://github.com/";

export const projects: Project[] = [
  {
    id: 1,
    title: "Otopart Management System",
    slug: "otopart-management-system",
    description:
      "Automotive spare-part management with an ASP.NET Core Web API backend and a React.js frontend.",
    overview:
      "Otopart Management System is an application for managing automotive spare-part data and stock movements. The backend is built as an ASP.NET Core Web API with Entity Framework Core and SQL Server, while the frontend uses React.js to consume the API.",
    problemStatement:
      "Spare-part shops often track parts, prices, and stock movements across separate spreadsheets. That makes it difficult to see current stock levels, trace incoming and outgoing parts, and keep records consistent when more than one person updates the data.",
    objectives: [
      "Centralize spare-part master data, categories, and suppliers in one SQL Server database.",
      "Provide RESTful endpoints for catalog, inventory, and stock-transaction workflows.",
      "Separate business logic and data access with the Repository Pattern.",
      "Deliver a React.js interface that consumes the API for day-to-day stock monitoring.",
    ],
    features: [
      {
        title: "Parts catalog",
        description:
          "Search, filter, and maintain spare parts with part numbers, categories, prices, and stock levels.",
      },
      {
        title: "Stock transactions",
        description:
          "Record incoming and outgoing stock so every quantity change has a clear audit trail.",
      },
      {
        title: "Low-stock visibility",
        description:
          "Surface parts that fall below their minimum stock threshold for faster replenishment.",
      },
      {
        title: "RESTful API",
        description:
          "Expose structured JSON endpoints for parts, categories, and stock operations.",
      },
      {
        title: "React dashboard",
        description:
          "Give operators a focused interface for reviewing data served by the API.",
      },
    ],
    responsibilities: [
      "Designed the relational database schema and entity relationships for parts, categories, and stock transactions.",
      "Built REST API endpoints with ASP.NET Core and validated incoming requests.",
      "Implemented data access with Entity Framework Core and the Repository Pattern.",
      "Connected the React.js frontend to the API and handled loading and error states.",
    ],
    technicalImplementation: [
      {
        title: "Layered API structure",
        description:
          "Controllers handle HTTP requests, services hold business rules, and repositories isolate EF Core queries from the rest of the application.",
      },
      {
        title: "Entity Framework Core mapping",
        description:
          "Entities and relationships are configured with EF Core, using LINQ for filtering, paging, and stock lookups.",
      },
      {
        title: "Consistent API contracts",
        description:
          "Request and response models keep the React client decoupled from database entities.",
      },
      {
        title: "Atomic stock updates",
        description:
          "Incoming and outgoing transaction records and the matching quantity updates are saved in one EF Core unit of work.",
      },
    ],
    challenges: [
      {
        challenge:
          "Stock data is easy to corrupt when an incoming or outgoing record is saved without updating the part quantity.",
        solution:
          "Grouped the transaction record and quantity update in one EF Core save operation, with validation before changes are committed.",
      },
      {
        challenge:
          "Returning EF Core entities directly would tightly couple the React client to the database model.",
        solution:
          "Mapped entities to dedicated response models and kept query logic inside repositories.",
      },
    ],
    screenshots: [
      {
        src: "/projects/otopart-management-system/inventory.png",
        alt: "Otopart stock dashboard showing summary cards and a table of spare parts",
        label: "Stock dashboard",
      },
      {
        src: "/projects/otopart-management-system/api.png",
        alt: "Otopart API reference listing spare-part endpoints with request and response JSON",
        label: "REST API reference",
      },
    ],
    technologies: [
      "ASP.NET Core Web API",
      "C#",
      "SQL Server",
      "Entity Framework Core",
      "Repository Pattern",
      "React.js",
    ],
    category: "Backend Development",
    thumbnail: "/projects/otopart-management-system/cover.png",
    githubUrl: GITHUB_PLACEHOLDER,
    featured: true,
    role: "Backend & API Developer",
  },
  {
    id: 2,
    title: "Inventory Management System",
    slug: "inventory-management-system",
    description:
      "A web-based inventory system built with ASP.NET Web Forms, SQL Server, and stored procedures to track stock movement.",
    overview:
      "Inventory Management System is a web application for recording and monitoring stock across warehouse items. It was built with .NET Framework, ASP.NET Web Forms, and SQL Server, with data access organized through the DAO Pattern and Stored Procedures.",
    problemStatement:
      "Manual stock cards and spreadsheets leave room for duplicate item codes, missed stock movements, and slow monthly reporting. The system replaces those records with one structured workflow for item data and stock transactions.",
    objectives: [
      "Provide one source of truth for item master data and stock quantities.",
      "Record incoming and outgoing stock with clear document references.",
      "Move data access and reporting into SQL Server stored procedures.",
      "Keep the codebase organized with a consistent DAO layer.",
    ],
    features: [
      {
        title: "Item master",
        description:
          "Maintain item codes, names, units, categories, and minimum stock levels.",
      },
      {
        title: "Stock in and stock out",
        description:
          "Record receipts and issues while keeping a history of every movement.",
      },
      {
        title: "Stock reports",
        description:
          "View current stock and movement recaps generated from SQL Server.",
      },
      {
        title: "Low-stock alerts",
        description:
          "Highlight items whose quantity has reached the reorder threshold.",
      },
      {
        title: "Server-side validation",
        description:
          "Validate item data and quantities on the server before stored procedures are called.",
      },
    ],
    responsibilities: [
      "Designed normalized SQL Server tables and relationships for items and stock transactions.",
      "Wrote stored procedures for CRUD operations, stock updates, and reporting.",
      "Implemented the DAO layer to keep database calls out of Web Forms code-behind.",
      "Built ASP.NET Web Forms pages with server-side validation and data grids.",
    ],
    technicalImplementation: [
      {
        title: "DAO Pattern",
        description:
          "Each data operation lives in a dedicated DAO class, so pages call clear methods instead of embedding SQL in code-behind.",
      },
      {
        title: "Stored procedures",
        description:
          "Set-based SQL operations handle stock updates and report queries close to the data.",
      },
      {
        title: "Parameterized queries",
        description:
          "All inputs are passed as parameters to reduce SQL injection risk and keep execution plans reusable.",
      },
      {
        title: "Web Forms server controls",
        description:
          "GridView and form controls render data while code-behind coordinates validation and DAO calls.",
      },
    ],
    challenges: [
      {
        challenge:
          "Stock updates and transaction inserts must stay in sync when a form is submitted.",
        solution:
          "Handled the movement insert and stock update inside one stored procedure so both changes succeed or fail together.",
      },
      {
        challenge:
          "Mixing SQL inside code-behind made pages harder to maintain and test.",
        solution:
          "Moved data access into DAO classes and stored procedures, leaving the pages responsible only for input and presentation.",
      },
    ],
    screenshots: [
      {
        src: "/projects/inventory-management-system/dashboard.png",
        alt: "Inventory dashboard with stock summary, recent movements, and low-stock items",
        label: "Stock overview",
      },
      {
        src: "/projects/inventory-management-system/stock.png",
        alt: "Stock-in form and transaction history in the inventory management system",
        label: "Stock transaction",
      },
    ],
    technologies: [
      ".NET Framework",
      "C#",
      "ASP.NET Web Forms",
      "SQL Server",
      "DAO Pattern",
      "Stored Procedures",
    ],
    category: "Web Application",
    thumbnail: "/projects/inventory-management-system/cover.png",
    githubUrl: GITHUB_PLACEHOLDER,
    featured: false,
    role: "Software Developer",
  },
  {
    id: 3,
    title: "Alonica Cafe Management System",
    slug: "alonica-cafe-management-system",
    description:
      "A cafe management system for menus, orders, and daily operations built with Laravel, Blade, and Livewire.",
    overview:
      "Alonica Cafe Management System is a Laravel-based application for managing the cafe’s menu and daily orders. Blade templates provide the server-rendered interface, while Livewire adds reactive behavior without a separate frontend application.",
    problemStatement:
      "Cafes that record orders on paper or separate notes struggle to keep menu availability, order status, and daily sales data aligned. Staff need one place to take orders and see what needs to be prepared.",
    objectives: [
      "Manage menu categories, items, and prices from one admin interface.",
      "Record dine-in and takeaway orders quickly at the counter.",
      "Track order status from new to completed.",
      "Give owners a simple recap of daily orders and sales.",
    ],
    features: [
      {
        title: "Menu management",
        description:
          "Create, update, and organize menu items by category with price and availability.",
      },
      {
        title: "Order entry",
        description:
          "Build an order from the active menu, set quantities, and send it to the kitchen queue.",
      },
      {
        title: "Order status queue",
        description:
          "Move orders through new, in progress, and completed states.",
      },
      {
        title: "Daily recap",
        description:
          "Summarize order counts and sales totals for the current day.",
      },
      {
        title: "Reactive filtering",
        description:
          "Livewire-powered search and category filters update the menu list without a full page reload.",
      },
    ],
    responsibilities: [
      "Set up Laravel models, migrations, and relationships for menus, orders, and order items.",
      "Built Blade layouts and reusable components for the staff interface.",
      "Implemented Livewire components for the order screen and menu filtering.",
      "Validated order input and wrapped order creation in database transactions.",
    ],
    technicalImplementation: [
      {
        title: "Eloquent relationships",
        description:
          "Categories, menu items, orders, and order items are connected through Eloquent relationships for readable queries.",
      },
      {
        title: "Livewire components",
        description:
          "Interactive areas such as order entry and filters manage their own state inside Laravel’s server-rendered workflow.",
      },
      {
        title: "Transaction-safe orders",
        description:
          "Order headers and item rows are saved inside DB::transaction so a partially written order cannot reach the kitchen queue.",
      },
      {
        title: "Blade component structure",
        description:
          "Layouts and partials keep navigation, tables, and forms consistent across pages.",
      },
    ],
    challenges: [
      {
        challenge:
          "The order screen needs to update totals and item lists quickly without leaving the Laravel page.",
        solution:
          "Used Livewire to recompute order lines and totals on the server, keeping validation and business rules in one place.",
      },
      {
        challenge:
          "An order header could be saved while its items failed, leaving an empty order.",
        solution:
          "Wrapped header and item creation in a database transaction and validated menu selections before saving.",
      },
    ],
    screenshots: [
      {
        src: "/projects/alonica-cafe-management-system/orders.png",
        alt: "Alonica order screen showing menu items beside an active order ticket",
        label: "Order workspace",
      },
      {
        src: "/projects/alonica-cafe-management-system/menu.png",
        alt: "Alonica menu management table with categories, prices, and availability toggles",
        label: "Menu management",
      },
    ],
    technologies: ["Laravel", "PHP", "MySQL", "Blade", "Livewire"],
    category: "Full-Stack Development",
    thumbnail: "/projects/alonica-cafe-management-system/cover.png",
    githubUrl: GITHUB_PLACEHOLDER,
    featured: false,
    role: "Full-Stack Developer",
  },
  {
    id: 4,
    title: "Online Catering Platform",
    slug: "online-catering-platform",
    description:
      "An online catering ordering platform with menu packages, checkout, and Midtrans payment integration.",
    overview:
      "Online Catering Platform is a Laravel web application that lets customers browse catering packages, place an order, and pay online through Midtrans. The customer-facing pages are built with Blade and Tailwind CSS, while order and package data live in MySQL.",
    problemStatement:
      "Catering orders are often handled through chat and manual bank transfers. Customers have to ask for menus and prices, while the business must confirm payments and record order details by hand.",
    objectives: [
      "Present catering packages and prices in a browsable online catalog.",
      "Let customers build an order and complete payment through Midtrans.",
      "Keep payment status and order records synchronized.",
      "Give administrators a clear view of incoming orders and packages.",
    ],
    features: [
      {
        title: "Package catalog",
        description:
          "Browse catering packages with descriptions, pricing, and serving information.",
      },
      {
        title: "Cart and checkout",
        description:
          "Collect customer details, delivery date, and order notes before payment.",
      },
      {
        title: "Midtrans payment",
        description:
          "Create a payment transaction and send customers to their chosen Midtrans payment channel.",
      },
      {
        title: "Payment status updates",
        description:
          "Update orders from pending to paid or failed based on Midtrans notifications.",
      },
      {
        title: "Admin order management",
        description:
          "Review incoming orders, payment status, and delivery schedules from the dashboard.",
      },
    ],
    responsibilities: [
      "Designed the MySQL schema for packages, orders, order items, and payment records.",
      "Built the catalog, cart, and checkout flow with Laravel controllers and validation.",
      "Integrated Midtrans for transaction creation and payment status handling.",
      "Implemented responsive customer pages with Blade and Tailwind CSS.",
    ],
    technicalImplementation: [
      {
        title: "Server-side order totals",
        description:
          "Line totals and grand totals are recalculated on the server from package prices; client-submitted totals are never trusted.",
      },
      {
        title: "Midtrans integration",
        description:
          "The server creates Snap transactions with order details and uses the order ID to reconcile payment notifications.",
      },
      {
        title: "Notification handling",
        description:
          "Payment callbacks are validated and mapped to order status changes, with logging for mismatched amounts or unknown orders.",
      },
      {
        title: "Tailwind UI",
        description:
          "Utility-first styling keeps the catalog and checkout responsive without a separate design system.",
      },
    ],
    challenges: [
      {
        challenge:
          "Payment status can change after the customer leaves the checkout page.",
        solution:
          "Used Midtrans server notifications as the source of truth and updated the order status from the handler instead of relying on the browser redirect.",
      },
      {
        challenge:
          "Order totals must stay accurate even if a client tampers with the request.",
        solution:
          "Recomputed every line total and the grand total on the server from database prices before creating the payment transaction.",
      },
    ],
    screenshots: [
      {
        src: "/projects/online-catering-platform/storefront.png",
        alt: "Online catering storefront showing available catering packages",
        label: "Package catalog",
      },
      {
        src: "/projects/online-catering-platform/checkout.png",
        alt: "Catering checkout summary with Midtrans payment options",
        label: "Checkout and payment",
      },
    ],
    technologies: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Midtrans"],
    category: "Full-Stack Development",
    thumbnail: "/projects/online-catering-platform/cover.png",
    githubUrl: GITHUB_PLACEHOLDER,
    featured: true,
    role: "Full-Stack Developer",
  },
];

export const projectCategories = [
  "All projects",
  "Backend Development",
  "Web Application",
  "Full-Stack Development",
] as const;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectCards(): ProjectCardData[] {
  return projects.map(
    ({
      id,
      title,
      slug,
      description,
      technologies,
      category,
      thumbnail,
      githubUrl,
      demoUrl,
      featured,
    }) => ({
      id,
      title,
      slug,
      description,
      technologies,
      category,
      thumbnail,
      githubUrl,
      demoUrl,
      featured,
    }),
  );
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
