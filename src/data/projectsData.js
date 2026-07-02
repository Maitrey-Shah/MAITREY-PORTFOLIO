const websites = [
  ["Enreach Global", "A modern global services website with a professional, responsive interface.", "/projects/enreach-global.png", "https://www.enreachglobal.com/"],
  ["Vinayak Enterprise", "A responsive business website with a clean, structured presentation.", "/projects/vinayak-enterprise.png", "https://vinayak-enterprise.in/"],
  ["Elura Jewels", "A visually rich jewellery e-commerce experience with intuitive navigation.", "/projects/elura-jewels.png", "https://www.elurajewels.com/"],
  ["Urbanac Baroda", "A stylish hospitality website presenting Urbanac's ambience, menu, and experience.", "/projects/urbana-cafe.png", "https://www.urbanacbaroda.com/"],
  ["Zaira International", "A polished international business website designed for trust and clarity.", "/projects/zaira-international.png", "https://zairainternational.in/"],
  ["My Roomiee", "A modern accommodation platform helping users discover convenient living options.", "/projects/myroomiee.png", "https://www.myroomiee.com/"],
  ["Quebec", "A focused digital platform for seller growth, services, and brand visibility.", "/projects/seller-skyline.png", "https://seller-skyline-studio.lovable.app"],
  ["FitNFyt Web Software", "A dashboard-driven fitness management application with operational insights.", "/projects/fitnfyt-dashboard.png", "https://fitnfyt-websoftware.vercel.app/dashboard"],
  ["FitNFyt", "A fitness and wellness website built around healthier, more active lifestyles.", "/projects/fitnfyt-hero.webp", "https://fitnfyt.in/"],
  ["Janani Women's Hospital", "A reassuring healthcare website for women's medical and maternity services.", "/projects/janani-hospital.png", "https://jananiwomenshospital.in/"],
  ["Ridhii Astrology", "A spiritual consultation platform with an elegant, accessible digital presence.", "/projects/ridhii-astrology.png", "https://ridhiiastrologyy.com/"],
  ["Homenest PG", "A modern PG accommodation platform with a contemporary property-discovery experience.", "/projects/homehaven-ai.png", "https://homehaven-ai-dream.lovable.app"],
  ["Shreeji Music Academy", "A creative music academy website for professional guitar and piano training.", "/projects/lyrical-lens.png", "https://lyrical-lens-platform.lovable.app"],
  ["Airtel Broadband Vadodara", "A lead-focused broadband service website for customers across Vadodara.", "/projects/airtel-broadband.png", "https://airtelbroadbandvadodara.in/"],
  ["Broadband Vadodara City", "A local broadband discovery website with clear plans and service information.", "/projects/broadband-vadodara.png", "https://broadbandvadodaracity.com/"],
  ["Amigos Cafe", "A premium digital restaurant menu designed for quick, engaging browsing.", "/projects/amigos-luxe.png", "https://amigos-luxe-menu.lovable.app"],
  ["Grow Protect Prosper", "A modern financial-growth concept focused on planning, protection, and prosperity.", "/projects/grow-protect-prosper.png", "https://grow-protect-prosper.lovable.app"],
  ["Janani CareOrbit", "An intuitive healthcare platform combining ERP, EMR, and AI for complete hospital and clinic management.", "/projects/janani-careorbit.png", "https://janani-careorbit.vercel.app/"],
].map(([title, desc, image, demoLink]) => ({
  title,
  desc,
  image,
  codeLink: "",
  demoLink,
}));

const projectsData = {
  Websites: websites,
  Applications: [
    {
      title: "Virtual Travel Planner",
      desc: "An AI-powered Android travel planner built with Kotlin, Google Maps API, Firebase Authentication, and Firestore for personalized itineraries and route discovery.",
      image: "/project2.jpg",
      codeLink: "",
      demoLink: "",
    },
    {
      title: "Employee Management System",
      desc: "A full-stack CRM for clients, leads, employee workflows, role-based access, dashboard analytics, and real-time business operations.",
      image: "/excelanalyticsplatform.png",
      codeLink: "",
      demoLink: "",
    },
  ],
  IoT: [
    {
      title: "Wireless Controlled Military Combat Robot",
      desc: "An Arduino and IoT-based autonomous robot designed for border surveillance, hazardous operations, navigation, and target detection.",
      image: "/smart-door-lock.jpg",
      codeLink: "",
      demoLink: "",
    },
  ],
};

export default projectsData;
