// Portfolio project data.
// Add new project objects here whenever you complete more projects.

export const projects = [
  {
    id: "binodshopzone",
    year: 2026,
    title: "BinodShopZone",
    subtitle: "Full-Stack eCommerce Application",

    description:
      "A full-stack eCommerce application featuring product management, customer authentication, shopping cart, checkout and order management.",

    summary:
      "Designed and developed a complete eCommerce application using React.js, ASP.NET Core and SQL Server, with separate customer and administration functionality.",

    role: "Full-Stack Development",

    image: `${import.meta.env.BASE_URL}images/binodshopzone/homepage.png`,

    tags: [
      "React.js",
      "JavaScript",
      "C#",
      "ASP.NET Core",
      "SQL Server",
      "Tailwind CSS",
    ],

    features: [
      "Customer registration and authentication",
      "Product browsing and category management",
      "Shopping cart and checkout functionality",
      "Customer order history and order management",
      "Admin dashboard and product management",
      "Order status and inventory management",
      "Responsive user interface",
    ],

    liveUrl:
      "https://react-ecommerce-app-tau-liard.vercel.app/",

    githubUrl:
      "https://github.com/regmibinod/react-ecommerce-app",
  },

  {
    id: "bud-auto",
    year: 2021,
    title: "Bud Auto",
    subtitle: "Client Website Development",

    description:
      "A website independently developed for Bud Automotive & Auto Electrical Limited, presenting its automotive services and business information.",

    summary:
      "Designed and developed a business website using HTML, CSS and JavaScript, focusing on presenting company information and creating an accessible online presence.",

    role: "Independent Client Project",

    image: `${import.meta.env.BASE_URL}images/budauto/homepage.png`,

    tags: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Web Design",
    ],

    features: [
      "Business homepage and company information",
      "About and FAQ sections",
      "Google review presentation",
      "Google search-related content",
      "Map and location information",
      "Website layout and styling",
    ],

    liveUrl: "https://budauto.co.nz/",

    githubUrl: "",
  },
];