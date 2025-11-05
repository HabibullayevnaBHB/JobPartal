
import React from "react";
import Header from "../components/Header";
import { useLanguage } from "../contexts/LanguageContext";
import { MapPin, Briefcase, Clock } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function Jobs() {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const employerFilter = searchParams.get("employer");
 const navigate = useNavigate();
  const jobs = [
  // TechCorp Uzbekistan
  {
    id: 1,
    title: "Senior Frontend Dasturchi",
    company: "TechCorp Uzbekistan",
    salary: "$1000-1500",
    location: "Toshkent",
    workType: "To‘liq stavka",
    posted: "2 kun oldin",
    skills: ["React", "TypeScript", "3+ yil tajriba"],
    employerId: "1",
    logo: "/src/img/8XTtM717069723229632_l.jpg",
  },
  {
    id: 2,
    title: "Backend Muhandis",
    company: "TechCorp Uzbekistan",
    salary: "$1200-1800",
    location: "Toshkent",
    workType: "To‘liq stavka",
    posted: "5 kun oldin",
    skills: ["Node.js", "PostgreSQL", "Docker"],
    employerId: "1",
    logo: "/src/img/8XTtM717069723229632_l.jpg",
  },
  {
    id: 3,
    title: "Junior Frontend Dasturchi",
    company: "TechCorp Uzbekistan",
    salary: "$600-900",
    location: "Toshkent",
    workType: "To‘liq stavka",
    posted: "3 kun oldin",
    skills: ["React", "JavaScript", "HTML/CSS"],
    employerId: "1",
    logo: "/src/img/8XTtM717069723229632_l.jpg",
  },

  // NexaSoft Solutions
  {
    id: 4,
    title: "UI/UX Dizayner",
    company: "NexaSoft Solutions",
    salary: "$800-1200",
    location: "Toshkent",
    workType: "Gibrid",
    posted: "1 hafta oldin",
    skills: ["Figma", "Research", "Prototiplash"],
    employerId: "2",
    logo: "/src/img/nexa_soft_inc_logo.jpeg",
  },
  {
    id: 5,
    title: "Project Manager",
    company: "NexaSoft Solutions",
    salary: "$1200-1600",
    location: "Toshkent",
    workType: "To‘liq stavka",
    posted: "3 kun oldin",
    skills: ["Agile/Scrum", "Team management", "Communication"],
    employerId: "2",
    logo: "/src/img/nexa_soft_inc_logo.jpeg",
  },

  // Digital Hub IT Group
  {
    id: 6,
    title: "Digital Marketing Mutaxassisi",
    company: "Digital Hub IT Group",
    salary: "$600-900",
    location: "Samarqand",
    workType: "To‘liq stavka • Masofaviy",
    posted: "1 hafta oldin",
    skills: ["SMM", "SEO", "Analitika"],
    employerId: "3",
    logo: "/src/img/Hubit1.jpeg",
  },

  // CodeLine Academy & Tech
  {
    id: 7,
    title: "QA Tester",
    company: "CodeLine Academy & Tech",
    salary: "$700-1000",
    location: "Andijon",
    workType: "Gibrid",
    posted: "3 kun oldin",
    skills: ["Manual Testing", "Automation Testing", "Jira"],
    employerId: "4",
    logo: "/src/img/CodeLine Academy & Tech.jpeg",
  },

  // InnoVerse Labs
  {
    id: 8,
    title: "Data Analyst",
    company: "InnoVerse Labs",
    salary: "$900-1300",
    location: "Toshkent",
    workType: "To‘liq stavka • Masofaviy",
    posted: "2 kun oldin",
    skills: ["SQL", "Power BI", "Analitik fikrlash"],
    employerId: "5",
    logo: "/src/img/InnoVerseLabs1.jpeg",
  },
  {
    id: 9,
    title: "AI Specialist",
    company: "InnoVerse Labs",
    salary: "$1400-2000",
    location: "Toshkent",
    workType: "To‘liq stavka",
    posted: "2 kun oldin",
    skills: ["Machine Learning", "Python", "Data Analytics"],
    employerId: "5",
    logo: "/src/img/InnoVerseLabs.jpeg",
  },

  // NextGen Tech
  {
    id: 10,
    title: "DevOps Muhandis",
    company: "NextGen Tech",
    salary: "$1500-2000",
    location: "Toshkent",
    workType: "To‘liq stavka",
    posted: "5 kun oldin",
    skills: ["Docker", "Kubernetes", "AWS/Azure"],
    employerId: "6",
    logo: "/src/img/NextGenTech.jpeg",
  },

  // UzFinTech Systems
  {
    id: 11,
    title: "FinTech Developer",
    company: "UzFinTech Systems",
    salary: "$1200-1800",
    location: "Toshkent",
    workType: "To‘liq stavka",
    posted: "5 kun oldin",
    skills: ["Mobile App", "Banking API", "Security"],
    employerId: "7",
    logo: "/src/img/UzFinTechSystems.jpeg",
  },

  // LogiSmart AI
  {
    id: 12,
    title: "Logistics AI Engineer",
    company: "LogiSmart AI",
    salary: "$1300-1900",
    location: "Toshkent",
    workType: "To‘liq stavka",
    posted: "1 hafta oldin",
    skills: ["Python", "AI algorithms", "Logistics optimization"],
    employerId: "8",
    logo: "/src/img/LogiSmartAI.jpg",
  },

  // SkyCloud Data Center
  {
    id: 13,
    title: "Cloud Solutions Architect",
    company: "SkyCloud Data Center",
    salary: "$1600-2200",
    location: "Toshkent",
    workType: "To‘liq stavka",
    posted: "3 kun oldin",
    skills: ["AWS", "Cloud Security", "DevOps"],
    employerId: "9",
    logo: "/src/img/SkyCloud.jpg",
  },

  // BrandMaster Agency
  {
    id: 14,
    title: "Content Writer",
    company: "BrandMaster Agency",
    salary: "$400-700",
    location: "Farg‘ona",
    workType: "Masofaviy",
    posted: "3 kun oldin",
    skills: ["SEO", "Copywriting", "Content planning"],
    employerId: "10",
    logo: "/src/img/BrandMaster.webp",
  },

  // DevNation Labs
  {
    id: 15,
    title: "Full Stack Developer",
    company: "DevNation Labs",
    salary: "$1000-1500",
    location: "Namangan",
    workType: "To‘liq stavka",
    posted: "1 hafta oldin",
    skills: ["React", "Node.js", "PostgreSQL"],
    employerId: "11",
    logo: "/src/img/DevNationLabs.jpeg",
  },
];

  const filtered = employerFilter
    ? jobs.filter((job) => job.employerId === employerFilter)
    : jobs;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />

      <main className="max-w-6xl px-4 py-20 mx-auto">
        <h1 className="mb-10 text-3xl font-bold text-center text-gray-900 dark:text-white">
          {t("jobListings") || "Orzuingizdagi ishni toping"}
        </h1>

        <div className="grid gap-6">
          {filtered.map((job) => (
            <div
              key={job.id}
              className="p-6 transition bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700 rounded-2xl hover:shadow-xl"
            >
              <div className="flex items-start gap-4">
                
                <img
                  src={job.logo}
                  alt="logo"
                  className="object-cover border w-14 h-14 rounded-xl"
                />

                <div className="flex-1">
                  
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                      {job.title}
                    </h2>

                    <span className="px-3 py-1 text-xs text-gray-700 bg-gray-100 rounded-full dark:bg-gray-700 dark:text-gray-300">
                      {job.workType}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-gray-500">{job.company}</p>

                  <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-600 dark:text-gray-300">
                    <span className="flex items-center gap-1">
                      <MapPin size={16} /> {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase size={16} /> {job.salary}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={16} /> {job.posted}
                    </span>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {job.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs text-blue-600 rounded-full bg-blue-50 dark:bg-blue-900/40 dark:text-blue-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-end gap-3 mt-5">
                    <button className="px-4 py-2 text-sm text-gray-700 bg-gray-100 rounded-lg dark:bg-gray-700 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600">
                      Saqlash
                    </button>
                  <button
                      onClick={() => navigate(`/apply/${job.id}`)}
                      className="px-5 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                    >
                      Ariza topshirish
                    </button>

                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
