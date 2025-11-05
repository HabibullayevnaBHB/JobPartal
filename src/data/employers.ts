// // src/data/employers.ts

// export interface Employer {
//   id: string;
//   name: string;
//   logo: string;
//   banner: string;
//   industry: string;
//   location: string;
//   employees: string;
//   openPositions: number;
//   description: string;
//   established: string;
//   website: string;
//   gallery: string[];
//   video: string;
//   rating: number; // foiz (0-100)
//   projects?: {
//     name: string;
//     image: string;
//     description: string;
//   }[];
//   stats?: {
//     globalClients: number;
//     annualRevenue: number;
//     globalRanking: number;
//     innovativeProjects: number;
//   };
// }

// export const employers: Employer[] = [
//   {
//     id: "1",
//     name: "TechCorp Uzbekistan",
//     logo: "/src/img/8XTtM717069723229632_l.jpg",
//     banner: "/images/companies/techcorp-banner.jpg",
//     industry: "Axborot texnologiyalari",
//     location: "Toshkent",
//     employees: "50-100 xodim",
//     openPositions: 5,
//     description: "Web va mobil ilovalar ishlab chiqishga ixtisoslashgan yetakchi IT kompaniya.",
//     established: "2018",
//     website: "techcorp.uz",
//     gallery: [
//       "/images/companies/techcorp-office1.jpg",
//       "/images/companies/techcorp-office2.jpg"
//     ],
//     video: "https://youtu.be/v-9LW78-JPs?si=30b1UTUuvSv8nqqG",
//     rating: 90,
//     projects: [
//       { name: "Project A", image: "/images/projects/a.jpg", description: "Web platforma" },
//       { name: "Project B", image: "/images/projects/b.jpg", description: "Mobil ilova" }
//     ],
//     stats: { globalClients: 120, annualRevenue: 15, globalRanking: 8, innovativeProjects: 12 }
//   },
//   {
//     id: "2",
//     name: "NexaSoft Solutions",
//     logo: "/src/img/nexa_soft_inc_logo.jpeg",
//     banner: "/images/companies/nexasoft-banner.jpg",
//     industry: "Dasturiy ta'minot va avtomatlashtirish",
//     location: "Toshkent",
//     employees: "100-200 xodim",
//     openPositions: 8,
//     description: "Korxona jarayonlarini avtomatlashtirish, CRM va ERP tizimlar ishlab chiqish bo‘yicha innovatsion kompaniya.",
//     established: "2016",
//     website: "nexasoft.uz",
//     gallery: [
//       "/images/companies/nexasoft-office1.jpg",
//       "/images/companies/nexasoft-office2.jpg",
//       "/images/companies/nexasoft-team.jpg"
//     ],
//     video: "https://www.youtube.com/embed/ysz5S6PUM-U",
//     rating: 85,
//     projects: [
//       { name: "ERP System", image: "/images/projects/erp.jpg", description: "Biznesni avtomatlashtirish" }
//     ],
//     stats: { globalClients: 200, annualRevenue: 25, globalRanking: 10, innovativeProjects: 18 }
//   },
//   {
//     id: "3",
//     name: "Digital Hub IT Group",
//     logo: "/src/img/hubit.png",
//     banner: "/images/companies/digitalhub-banner.jpg",
//     industry: "Raqamli xizmatlar va marketing",
//     location: "Samarqand",
//     employees: "30-60 xodim",
//     openPositions: 3,
//     description: "Marketing, web dizayn, SMM va brending bo‘yicha yirik raqamli agentlik.",
//     established: "2020",
//     website: "digitalhub.uz",
//     gallery: [
//       "/images/companies/digitalhub-office1.jpg",
//       "/images/companies/digitalhub-office2.jpg",
//       "/images/companies/digitalhub-studio.jpg"
//     ],
//     video: "https://www.youtube.com/embed/ScMzIvxBSi4",
//     rating: 88,
//     projects: [
//       { name: "Branding Project", image: "/images/projects/branding.jpg", description: "Kompaniya brendingi" }
//     ],
//     stats: { globalClients: 50, annualRevenue: 8, globalRanking: 25, innovativeProjects: 7 }
//   },
//   {
//     id: "4",
//     name: "CodeLine Academy & Tech",
//     logo: "/src/img/digital.png",
//     banner: "/images/companies/codeline-banner.jpg",
//     industry: "IT ta'lim va dasturiy xizmatlar",
//     location: "Andijon",
//     employees: "20-50 xodim",
//     openPositions: 4,
//     description: "IT kurslar, startuplar uchun texnik yordam, web va mobil ilovalar ishlab chiqish bilan shug‘ullanadi.",
//     established: "2019",
//     website: "codeline.uz",
//     gallery: [
//       "/images/companies/codeline-office1.jpg",
//       "/images/companies/codeline-office2.jpg"
//     ],
//     video: "https://www.youtube.com/embed/aqz-KE-bpKQ",
//     rating: 92,
//     projects: [
//       { name: "E-learning Platform", image: "/images/projects/elearning.jpg", description: "Online ta'lim platformasi" }
//     ],
//     stats: { globalClients: 40, annualRevenue: 5, globalRanking: 30, innovativeProjects: 5 }
//   },
//   {
//     id: "5",
//     name: "InnoVerse Labs",
//     logo: "/src/img/innoverse.png",
//     banner: "/images/companies/innoverse-banner.jpg",
//     industry: "Sun’iy intellekt va texnologik tadqiqotlar",
//     location: "Toshkent",
//     employees: "80-150 xodim",
//     openPositions: 10,
//     description: "AI, Machine Learning, Data Analytics va robototexnika bo‘yicha innovatsion tadqiqotlar olib boruvchi kompaniya.",
//     established: "2021",
//     website: "innoverse.uz",
//     gallery: [
//       "/images/companies/innoverse-lab1.jpg",
//       "/images/companies/innoverse-lab2.jpg",
//       "/images/companies/innoverse-team.jpg"
//     ],
//     video: "https://www.youtube.com/embed/2vjPBrBU-TM",
//     rating: 95,
//     projects: [
//       { name: "AI Research", image: "/images/projects/ai.jpg", description: "Sun’iy intellekt tadqiqotlari" }
//     ],
//     stats: { globalClients: 60, annualRevenue: 12, globalRanking: 12, innovativeProjects: 10 }
//   },
//   {
//     id: "6",
//     name: "NextGen Tech",
//     logo: "/src/img/nex.png",
//     banner: "/images/companies/nextgen-banner.jpg",
//     industry: "Sun’iy intellekt va avtomatlashtirish",
//     location: "Toshkent",
//     employees: "80-150 xodim",
//     openPositions: 7,
//     description: "AI asosidagi biznes jarayonlarini avtomatlashtirish va korporativ IT echimlar yaratishda yetakchi innovatsion kompaniya.",
//     established: "2020",
//     website: "nextgen.uz",
//     gallery: [
//       "/images/companies/nextgen-office1.jpg",
//       "/images/companies/nextgen-office2.jpg"
//     ],
//     video: "https://www.youtube.com/embed/5qap5aO4i9A",
//     rating: 89,
//     projects: [
//       { name: "Automation Project", image: "/images/projects/automation.jpg", description: "Biznes jarayonlarini avtomatlashtirish" }
//     ],
//     stats: { globalClients: 70, annualRevenue: 20, globalRanking: 15, innovativeProjects: 9 }
//   },
//   {
//   id: "7",
//   name: "UzFinTech Systems",
//   logo: "/src/img/uzfintech.png",
//   banner: "/images/companies/uzfintech-banner.jpg",
//   industry: "FinTech va mobil to‘lovlar",
//   location: "Toshkent",
//   employees: "120-250 xodim",
//   openPositions: 6,
//   description: "Banklar va to‘lov tizimlari uchun xavfsiz mobil to‘lov ilovalari va fintech yechimlar ishlab chiqaradi.",
//   established: "2017",
//   website: "uzfintech.uz",
//   gallery: [
//     "/images/companies/uzfintech-office1.jpg",
//     "/images/companies/uzfintech-office2.jpg"
//   ],
//   video: "https://www.youtube.com/embed/xNc-xhH8k8k",
//   rating: 91,
//   projects: [
//     { name: "QR Payment App", image: "/images/projects/qrpay.jpg", description: "QR orqali to‘lov tizimi" },
//     { name: "Crypto Wallet", image: "/images/projects/cryptowallet.jpg", description: "Blockchain asosida xavfsiz hamyon" }
//   ],
//   stats: { globalClients: 260, annualRevenue: 35, globalRanking: 14, innovativeProjects: 22 }
// },

// {
//   id: "8",
//   name: "LogiSmart AI",
//   logo: "/src/img/logismart.png",
//   banner: "/images/companies/logismart-banner.jpg",
//   industry: "AI va logistika",
//   location: "Toshkent",
//   employees: "60-120 xodim",
//   openPositions: 4,
//   description: "Logistika kompaniyalari uchun AI asosida marshrutlar optimizatsiyasi va yuk avtomatlashtirish tizimlari.",
//   established: "2019",
//   website: "logismart.uz",
//   gallery: [
//     "/images/companies/logismart-office1.jpg",
//     "/images/companies/logismart-office2.jpg"
//   ],
//   video: "https://www.youtube.com/embed/KKNd0GJq8jY",
//   rating: 87,
//   projects: [
//     { name: "Route AI Engine", image: "/images/projects/routeai.jpg", description: "AI marshrut optimizatsiya tizimi" }
//   ],
//   stats: { globalClients: 90, annualRevenue: 14, globalRanking: 24, innovativeProjects: 9 }
// },

// {
//   id: "9",
//   name: "SkyCloud Data Center",
//   logo: "/src/img/skycloud.png",
//   banner: "/images/companies/skycloud-banner.jpg",
//   industry: "Cloud computing va data center",
//   location: "Toshkent",
//   employees: "150-300 xodim",
//   openPositions: 12,
//   description: "O‘zbekistonning eng yirik bulutli infratuzilma va data markaz operatorlaridan biri.",
//   established: "2014",
//   website: "skycloud.uz",
//   gallery: [
//     "/images/companies/skycloud-office1.jpg",
//     "/images/companies/skycloud-dc.jpg"
//   ],
//   video: "https://www.youtube.com/embed/O9R6vHwYz1A",
//   rating: 93,
//   projects: [
//     { name: "Cloud VPS Platform", image: "/images/projects/cloudvps.jpg", description: "Bulutli server platforma" }
//   ],
//   stats: { globalClients: 400, annualRevenue: 60, globalRanking: 6, innovativeProjects: 30 }
// },

// {
//   id: "10",
//   name: "BrandMaster Agency",
//   logo: "/src/img/brandmaster.png",
//   banner: "/images/companies/brandmaster-banner.jpg",
//   industry: "Marketing va media",
//   location: "Farg‘ona",
//   employees: "25-60 xodim",
//   openPositions: 2,
//   description: "Raqamli marketing, kontent ishlab chiqarish va SMM bo‘yicha yetakchi kreativ agentlik.",
//   established: "2019",
//   website: "brandmaster.uz",
//   gallery: [
//     "/images/companies/brandmaster-team.jpg",
//     "/images/companies/brandmaster-studio.jpg"
//   ],
//   video: "https://www.youtube.com/embed/gvdf5n-zI14",
//   rating: 84,
//   projects: [
//     { name: "Brand Identity", image: "/images/projects/brandid.jpg", description: "Kompleks brending" }
//   ],
//   stats: { globalClients: 40, annualRevenue: 5, globalRanking: 41, innovativeProjects: 6 }
// },

// {
//   id: "11",
//   name: "DevNation Labs",
//   logo: "/src/img/devnation.png",
//   banner: "/images/companies/devnation-banner.jpg",
//   industry: "Full-stack development & Startup support",
//   location: "Namangan",
//   employees: "40-90 xodim",
//   openPositions: 5,
//   description: "Startuplar uchun dasturiy ta'minot, UI/UX dizayn va texnologik konsultatsiya xizmatlari.",
//   established: "2022",
//   website: "devnation.uz",
//   gallery: [
//     "/images/companies/devnation-office1.jpg",
//     "/images/companies/devnation-office2.jpg"
//   ],
//   video: "https://www.youtube.com/embed/Z1LmpiIGYNs",
//   rating: 88,
//   projects: [
//     { name: "SaaS Builder", image: "/images/projects/saasbuilder.jpg", description: "SaaS startup platformasi" }
//   ],
//   stats: { globalClients: 25, annualRevenue: 4, globalRanking: 52, innovativeProjects: 8 }
// }

// ];


// src/data/employers.ts

export interface Employer {
  id: string;
  name: string;
  logo: string;
  banner: string;
  industry: string;
  location: string;
  employees: string;
  openPositions: number;
  description: string;
  established: string;
  website: string;
  gallery: string[];
  video: string;
  rating: number; // foiz (0-100)
  projects?: {
    name: string;
    image: string;
    description: string;
  }[];
  stats?: {
    globalClients: number;
    annualRevenue: number;
    globalRanking: number;
    innovativeProjects: number;
  };
}

export const employers: Employer[] = [
  {
    id: "1",
    name: "TechCorp Uzbekistan",
    logo: "/src/img/8XTtM717069723229632_l.jpg",
    banner: "/images/companies/techcorp-banner.jpg",
    industry: "Axborot texnologiyalari",
    location: "Toshkent",
    employees: "50-100 xodim",
    openPositions: 5,
    description: "Web va mobil ilovalar ishlab chiqishga ixtisoslashgan yetakchi IT kompaniya.",
    established: "2018",
    website: "techcorp.uz",
    gallery: [
      "/src/img/techcorp.jpg",
      "/src/img/techcorp1.jpeg"
    ],
    video: "v-9LW78-JPs",
    rating: 90,
    projects: [
      { name: "Project A", image: "/src/img/techcorployiha.jpg", description: "Web platforma" },
      { name: "Project B", image: "/src/img/techcorployiha1.png", description: "Mobil ilova" }
    ],
    stats: { globalClients: 120, annualRevenue: 15, globalRanking: 8, innovativeProjects: 12 }
  },
  {
    id: "2",
    name: "NexaSoft Solutions",
    logo: "/src/img/nexa_soft_inc_logo.jpeg",
    banner: "/images/companies/nexasoft-banner.jpg",
    industry: "Dasturiy ta'minot va avtomatlashtirish",
    location: "Toshkent",
    employees: "100-200 xodim",
    openPositions: 8,
    description: "Korxona jarayonlarini avtomatlashtirish, CRM va ERP tizimlar ishlab chiqish bo‘yicha innovatsion kompaniya.",
    established: "2016",
    website: "nexasoft.uz",
    gallery: [
      "/src/img/nextsoft1.jpg",
      "/src/img/nextsoft.jpg",
      "/src/img/nextsoft2.jpg"
    ],
    video: "jfqz4EqMlKc?feature=share",
    rating: 85,
    projects: [
      { name: "ERP System", image: "/src/img/nextsoftloyiha.jpeg", description: "Biznesni avtomatlashtirish" }
    ],
    stats: { globalClients: 200, annualRevenue: 25, globalRanking: 10, innovativeProjects: 18 }
  },
  {
    id: "3",
    name: "Digital Hub IT Group",
    logo: "/src/img/hubit.png",
    banner: "/images/companies/digitalhub-banner.jpg",
    industry: "Raqamli xizmatlar va marketing",
    location: "Samarqand",
    employees: "30-60 xodim",
    openPositions: 3,
    description: "Marketing, web dizayn, SMM va brending bo‘yicha yirik raqamli agentlik.",
    established: "2020",
    website: "digitalhub.uz",
    gallery: [
      "/src/img/Hubit.webp",
      "/src/img/Hubit1.jpeg",
      "/src/img/Hubit2.jpeg"
    ],
    video: "Z_ST86ryAOI?si=2CupeMSL6LhX-778",
    rating: 88,
    projects: [
      { name: "Branding Project", image: "/src/img/Hubitloyiha.jpeg", description: "Kompaniya brendingi" }
    ],
    stats: { globalClients: 50, annualRevenue: 8, globalRanking: 25, innovativeProjects: 7 }
  },
  {
    id: "4",
    name: "CodeLine Academy & Tech",
    logo: "/src/img/digital.png",
    banner: "/images/companies/codeline-banner.jpg",
    industry: "IT ta'lim va dasturiy xizmatlar",
    location: "Andijon",
    employees: "20-50 xodim",
    openPositions: 4,
    description: "IT kurslar, startuplar uchun texnik yordam, web va mobil ilovalar ishlab chiqish bilan shug‘ullanadi.",
    established: "2019",
    website: "codeline.uz",
    gallery: [
      "/images/companies/codeline-office1.jpg",
      "/images/companies/codeline-office2.jpg"
    ],
    video: "-VDXBHLU8q4?si=neK9zST-Mn5mMdWQ",
    rating: 92,
    projects: [
      { name: "E-learning Platform", image: "/images/projects/elearning.jpg", description: "Online ta'lim platformasi" }
    ],
    stats: { globalClients: 40, annualRevenue: 5, globalRanking: 30, innovativeProjects: 5 }
  },
  {
    id: "5",
    name: "InnoVerse Labs",
    logo: "/src/img/innoverse.png",
    banner: "/images/companies/innoverse-banner.jpg",
    industry: "Sun’iy intellekt va texnologik tadqiqotlar",
    location: "Toshkent",
    employees: "80-150 xodim",
    openPositions: 10,
    description: "AI, Machine Learning, Data Analytics va robototexnika bo‘yicha innovatsion tadqiqotlar olib boruvchi kompaniya.",
    established: "2021",
    website: "innoverse.uz",
    gallery: [
      "/src/img/InnoVerseLabs.jpeg",
      "/src/img/InnoVerseLabs1.jpeg",
      "/src/img/InnoVerseLabs2.jpeg"
    ],
    video: "jDxuuXSfI8w?si=jcPGLHVtf2_gahHL",
    rating: 95,
    projects: [
      { name: "AI Research", image: "/src/img/InnoVerseLabslabaratoriya.jpg", description: "Sun’iy intellekt tadqiqotlari" }
    ],
    stats: { globalClients: 60, annualRevenue: 12, globalRanking: 12, innovativeProjects: 10 }
  },
  {
    id: "6",
    name: "NextGen Tech",
    logo: "/src/img/nex.png",
    banner: "/images/companies/nextgen-banner.jpg",
    industry: "Sun’iy intellekt va avtomatlashtirish",
    location: "Toshkent",
    employees: "80-150 xodim",
    openPositions: 7,
    description: "AI asosidagi biznes jarayonlarini avtomatlashtirish va korporativ IT echimlar yaratishda yetakchi innovatsion kompaniya.",
    established: "2020",
    website: "nextgen.uz",
    gallery: [
      "/src/img/NextGenTech.jpeg",
      "/src/img/NextGenTech1.webp"
    ],
    video: "7iJGIh-gvTE?si=zJaui5pISVa05whK",
    rating: 89,
    projects: [
      { name: "Automation Project", image: "/src/img/NextGenTechloyiha.webp", description: "Biznes jarayonlarini avtomatlashtirish" }
    ],
    stats: { globalClients: 70, annualRevenue: 20, globalRanking: 15, innovativeProjects: 9 }
  },
  {
  id: "7",
  name: "UzFinTech Systems",
  logo: "/src/img/uzfintech.png",
  banner: "/images/companies/uzfintech-banner.jpg",
  industry: "FinTech va mobil to‘lovlar",
  location: "Toshkent",
  employees: "120-250 xodim",
  openPositions: 6,
  description: "Banklar va to‘lov tizimlari uchun xavfsiz mobil to‘lov ilovalari va fintech yechimlar ishlab chiqaradi.",
  established: "2017",
  website: "uzfintech.uz",
  gallery: [
    "/images/companies/uzfintech-office1.jpg",
    "/images/companies/uzfintech-office2.jpg"
  ],
  video: "xNc-xhH8k8k",
  rating: 91,
  projects: [
    { name: "QR Payment App", image: "/images/projects/qrpay.jpg", description: "QR orqali to‘lov tizimi" },
    { name: "Crypto Wallet", image: "/images/projects/cryptowallet.jpg", description: "Blockchain asosida xavfsiz hamyon" }
  ],
  stats: { globalClients: 260, annualRevenue: 35, globalRanking: 14, innovativeProjects: 22 }
},

{
  id: "8",
  name: "LogiSmart AI",
  logo: "/src/img/logismart.png",
  banner: "/images/companies/logismart-banner.jpg",
  industry: "AI va logistika",
  location: "Toshkent",
  employees: "60-120 xodim",
  openPositions: 4,
  description: "Logistika kompaniyalari uchun AI asosida marshrutlar optimizatsiyasi va yuk avtomatlashtirish tizimlari.",
  established: "2019",
  website: "logismart.uz",
  gallery: [
    "/images/companies/logismart-office1.jpg",
    "/images/companies/logismart-office2.jpg"
  ],
  video: "KKNd0GJq8jY",
  rating: 87,
  projects: [
    { name: "Route AI Engine", image: "/images/projects/routeai.jpg", description: "AI marshrut optimizatsiya tizimi" }
  ],
  stats: { globalClients: 90, annualRevenue: 14, globalRanking: 24, innovativeProjects: 9 }
},

{
  id: "9",
  name: "SkyCloud Data Center",
  logo: "/src/img/skycloud.png",
  banner: "/images/companies/skycloud-banner.jpg",
  industry: "Cloud computing va data center",
  location: "Toshkent",
  employees: "150-300 xodim",
  openPositions: 12,
  description: "O‘zbekistonning eng yirik bulutli infratuzilma va data markaz operatorlaridan biri.",
  established: "2014",
  website: "skycloud.uz",
  gallery: [
    "/images/companies/skycloud-office1.jpg",
    "/images/companies/skycloud-dc.jpg"
  ],
  video: "O9R6vHwYz1A",
  rating: 93,
  projects: [
    { name: "Cloud VPS Platform", image: "/images/projects/cloudvps.jpg", description: "Bulutli server platforma" }
  ],
  stats: { globalClients: 400, annualRevenue: 60, globalRanking: 6, innovativeProjects: 30 }
},

{
  id: "10",
  name: "BrandMaster Agency",
  logo: "/src/img/brandmaster.png",
  banner: "/images/companies/brandmaster-banner.jpg",
  industry: "Marketing va media",
  location: "Farg‘ona",
  employees: "25-60 xodim",
  openPositions: 2,
  description: "Raqamli marketing, kontent ishlab chiqarish va SMM bo‘yicha yetakchi kreativ agentlik.",
  established: "2019",
  website: "brandmaster.uz",
  gallery: [
    "/images/companies/brandmaster-team.jpg",
    "/images/companies/brandmaster-studio.jpg"
  ],
  video: "gvdf5n-zI14",
  rating: 84,
  projects: [
    { name: "Brand Identity", image: "/images/projects/brandid.jpg", description: "Kompleks brending" }
  ],
  stats: { globalClients: 40, annualRevenue: 5, globalRanking: 41, innovativeProjects: 6 }
},

{
  id: "11",
  name: "DevNation Labs",
  logo: "/src/img/devnation.png",
  banner: "/images/companies/devnation-banner.jpg",
  industry: "Full-stack development & Startup support",
  location: "Namangan",
  employees: "40-90 xodim",
  openPositions: 5,
  description: "Startuplar uchun dasturiy ta'minot, UI/UX dizayn va texnologik konsultatsiya xizmatlari.",
  established: "2022",
  website: "devnation.uz",
  gallery: [
    "/images/companies/devnation-office1.jpg",
    "/images/companies/devnation-office2.jpg"
  ],
  video: "Z1LmpiIGYNs",
  rating: 88,
  projects: [
    { name: "SaaS Builder", image: "/images/projects/saasbuilder.jpg", description: "SaaS startup platformasi" }
  ],
  stats: { globalClients: 25, annualRevenue: 4, globalRanking: 52, innovativeProjects: 8 }
}

];
