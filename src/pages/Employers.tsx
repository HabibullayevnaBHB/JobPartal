
import React, { useState } from "react";
import { Briefcase, MapPin, Users, ArrowRight, ExternalLink, Search } from "lucide-react";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

export default function Employers() {
  const navigate = useNavigate();

  const employers = [
    {
      id: "1",
      logo: "/src/img/8XTtM717069723229632_l.jpg",
      name: "TechCorp Uzbekistan",
      industry: "Axborot texnologiyalari",
      location: "Toshkent",
      employees: "50-100 xodim",
      website: "techcorp.uz",
      description:
        "Web va mobil ilovalar ishlab chiqishga ixtisoslashgan yetakchi IT kompaniya.",
      openPositions: 5,
      established: "2018",
      banner: "/images/companies/techcorp-banner.jpg",
      gallery: [
        "/images/companies/techcorp-office1.jpg",
        "/images/companies/techcorp-office2.jpg",
      ],
      video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
    {
      id: "2",
      logo: "/src/img/nexa_soft_inc_logo.jpeg",
      name: "NexaSoft Solutions",
      industry: "Dasturiy ta'minot va avtomatlashtirish",
      location: "Toshkent",
      employees: "100-200 xodim",
      website: "nexasoft.uz",
      description:
        "Korxona jarayonlarini avtomatlashtirish, CRM va ERP tizimlar ishlab chiqish bo‘yicha innovatsion kompaniya.",
      openPositions: 8,
      established: "2016",
      banner: "/images/companies/nexasoft-banner.jpg",
      gallery: [
        "/images/companies/nexasoft-office1.jpg",
        "/images/companies/nexasoft-office2.jpg",
        "/images/companies/nexasoft-team.jpg",
      ],
      video: "https://www.youtube.com/embed/ysz5S6PUM-U",
    },
    {
      id: "3",
      logo: "/src/img/hubit.png",
      name: "Digital Hub IT Group",
      industry: "Raqamli xizmatlar va marketing",
      location: "Samarqand",
      employees: "30-60 xodim",
      website: "digitalhub.uz",
      description:
        "Marketing, web dizayn, SMM va brending bo‘yicha yirik raqamli agentlik. Zamonaviy dizayn va media yechimlar.",
      openPositions: 3,
      established: "2020",
      banner: "/images/companies/digitalhub-banner.jpg",
      gallery: [
        "/images/companies/digitalhub-office1.jpg",
        "/images/companies/digitalhub-office2.jpg",
        "/images/companies/digitalhub-studio.jpg",
      ],
      video: "https://www.youtube.com/embed/ScMzIvxBSi4",
    },
    {
      id: "4",
      logo: "/src/img/digital.png",
      name: "CodeLine Academy & Tech",
      industry: "IT ta'lim va dasturiy xizmatlar",
      location: "Andijon",
      employees: "20-50 xodim",
      website: "codeline.uz",
      description:
        "IT kurslar, startuplar uchun texnik yordam, web va mobil ilovalar ishlab chiqish bilan shug‘ullanadi.",
      openPositions: 4,
      established: "2019",
      banner: "/images/companies/codeline-banner.jpg",
      gallery: [
        "/images/companies/codeline-office1.jpg",
        "/images/companies/codeline-office2.jpg",
      ],
      video: "https://www.youtube.com/embed/aqz-KE-bpKQ",
    },
    {
      id: "5",
      logo: "/src/img/innoverse.png",
      name: "InnoVerse Labs",
      industry: "Sun’iy intellekt va texnologik tadqiqotlar",
      location: "Toshkent",
      employees: "80-150 xodim",
      website: "innoverse.uz",
      description:
        "AI, Machine Learning, Data Analytics va robototexnika bo‘yicha innovatsion tadqiqotlar olib boruvchi kompaniya.",
      openPositions: 10,
      established: "2021",
      banner: "/images/companies/innoverse-banner.jpg",
      gallery: [
        "/images/companies/innoverse-lab1.jpg",
        "/images/companies/innoverse-lab2.jpg",
        "/images/companies/innoverse-team.jpg",
      ],
      video: "https://www.youtube.com/embed/2vjPBrBU-TM",
    },
    {
      id: "6",
      logo: "/src/img/nex.png",
      name: "NextGen Tech",
      industry: "Sun’iy intellekt va avtomatlashtirish",
      location: "Toshkent",
      employees: "80-150 xodim",
      website: "nextgen.uz",
      description:
        "AI asosidagi biznes jarayonlarini avtomatlashtirish va korporativ IT echimlar yaratishda yetakchi innovatsion kompaniya.",
      openPositions: 7,
      established: "2020",
      banner: "/images/companies/nextgen-banner.jpg",
      gallery: [
        "/images/companies/nextgen-office1.jpg",
        "/images/companies/nextgen-office2.jpg",
      ],
      video: "https://www.youtube.com/embed/5qap5aO4i9A",
    },
  ];

  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");
  const [industryFilter, setIndustryFilter] = useState("");

  const regions = [
    "Toshkent",
    "Toshkent viloyati",
    "Samarqand",
    "Andijon",
    "Farg‘ona",
    "Namangan",
    "Buxoro",
    "Xorazm",
    "Qashqadaryo",
    "Surxondaryo",
    "Jizzax",
    "Sirdaryo",
    "Navoiy",
    "Qoraqalpog‘iston",
  ];

  const industries = [...new Set(employers.map((e) => e.industry))];

  const filteredEmployers = employers.filter((e) => {
    return (
      e.name.toLowerCase().includes(search.toLowerCase()) &&
      (region ? e.location === region : true) &&
      (industryFilter ? e.industry === industryFilter : true)
    );
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
      <Header />
      <main className="max-w-6xl px-4 pb-20 mx-auto pt-28">
        <h1 className="mb-6 text-3xl font-bold text-center text-gray-900 dark:text-white">
          🇺🇿 Eng yaxshi ish beruvchilar
        </h1>

        {/* 🔍 Search + Filters */}
        <div className="flex flex-col flex-wrap items-center gap-4 mb-10 md:flex-row md:justify-center">
          {/* Search input with icon */}
          <div className="relative w-full md:w-1/3">
            <Search
              size={20}
              className="absolute text-gray-400 -translate-y-1/2 top-1/2 left-3 dark:text-gray-500"
            />
            <input
              type="text"
              placeholder="Kompaniya nomi bo‘yicha qidirish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full py-2 pl-10 pr-4 text-gray-700 bg-white border border-gray-300 rounded-lg dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Region select */}
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="w-full px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg md:w-1/4 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Barcha hududlar</option>
            {regions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>

          {/* Industry select */}
          <select
            value={industryFilter}
            onChange={(e) => setIndustryFilter(e.target.value)}
            className="w-full px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg md:w-1/4 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Barcha sohalar</option>
            {industries.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
        </div>

        {/* ✅ Employer cards */}
        {filteredEmployers.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400">
            Hech qanday kompaniya topilmadi.
          </p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredEmployers.map((employer) => (
              <div
                key={employer.id}
                className="flex flex-col p-6 transition duration-300 bg-white border border-gray-100 shadow-lg dark:bg-gray-800 rounded-2xl hover:shadow-2xl dark:border-gray-700 hover:scale-105"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={employer.logo}
                    alt={employer.name}
                    className="object-cover w-16 h-16 shadow rounded-xl"
                  />
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {employer.name}
                    </h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {employer.industry}
                    </p>
                  </div>
                </div>

                <p className="mb-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  {employer.description}
                </p>

                <div className="mb-4 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                  <p className="flex items-center gap-2">
                    <MapPin size={16} /> {employer.location}
                  </p>
                  <p className="flex items-center gap-2">
                    <Users size={16} /> {employer.employees}
                  </p>
                  <p className="flex items-center gap-2">
                    <Briefcase size={16} /> {employer.openPositions} ta vakansiya
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 mt-auto border-t border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => navigate(`/jobs?employer=${employer.id}`)}
                    className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-white bg-blue-600 rounded-full hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                  >
                    Vakansiyalarni ko'rish <ArrowRight size={14} />
                  </button>

                  <button
                    onClick={() => navigate(`/employerdetail/${employer.id}`)}
                    className="flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Ko'proq ma'lumot <ExternalLink size={16} />
                  </button>

                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
