// import React, { useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import {
//   ArrowLeft,
//   ExternalLink,
//   Users,
//   Briefcase,
//   MapPin,
//   Play,
// } from "lucide-react";
// import Header from "../components/Header";

// interface Project {
//   name: string;
//   image: string;
//   description: string;
// }

// interface Stats {
//   globalClients: number;
//   annualRevenue: number;
//   globalRanking: number;
//   innovativeProjects: number;
// }

// interface Employer {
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
//   projects?: Project[];
//   rating: number;
//   stats?: Stats;
// }

// interface Props {
//   employers: Employer[];
// }

// // ✅ Aylana progress bar
// const CircularProgress: React.FC<{ value: number }> = ({ value }) => {
//   const radius = 30;
//   const circumference = 2 * Math.PI * radius;
//   const offset = circumference - (value / 100) * circumference;

//   return (
//     <div className="relative flex items-center justify-center w-20 h-20">
//       <svg className="w-20 h-20 transform -rotate-90">
//         <circle
//           cx="40"
//           cy="40"
//           r={radius}
//           stroke="rgba(255,255,255,0.15)"
//           strokeWidth="6"
//           fill="transparent"
//         />
//         <circle
//           cx="40"
//           cy="40"
//           r={radius}
//           stroke="#22c55e"
//           strokeWidth="6"
//           fill="transparent"
//           strokeDasharray={circumference}
//           strokeDashoffset={offset}
//           strokeLinecap="round"
//         />
//       </svg>
//       <span className="absolute text-lg font-semibold text-white">
//         {value}%
//       </span>
//     </div>
//   );
// };

// export default function Detail({ employers }: Props) {
//   const { id } = useParams<{ id: string }>();
//   const navigate = useNavigate();
//   const [selectedImage, setSelectedImage] = useState<string | null>(null);
//   const [videoOpen, setVideoOpen] = useState(false);

//   const employer = employers.find((e) => e.id === id);

//   if (!employer) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-gray-950">
//         <p className="text-gray-400">Kompaniya topilmadi.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#0f172a] text-white">
//       <Header />

//       {/* Banner */}
//       <div
//         className="relative w-full bg-center bg-cover h-80 md:h-96"
//         style={{ backgroundImage: `url(${employer.banner})` }}
//       >
//         <button
//           onClick={() => navigate(-1)}
//           className="absolute flex items-center gap-1 px-3 py-1 text-white bg-blue-600 rounded-full top-4 left-4 hover:bg-blue-700"
//         >
//           <ArrowLeft size={18} /> Orqaga
//         </button>
//       </div>

//       {/* Main */}
//       <main className="max-w-6xl px-6 py-12 mx-auto space-y-12">
//         {/* Upper Info */}
//         <div className="grid items-center gap-8 md:grid-cols-3">
//           <div className="flex flex-col items-center md:items-start">
//             <img
//               src={employer.logo}
//               alt={employer.name}
//               className="object-cover shadow-lg w-28 h-28 rounded-2xl"
//             />
//             <h1 className="mt-4 text-3xl font-bold">{employer.name}</h1>
//             <p className="text-gray-400">{employer.industry}</p>
//             <div className="mt-3 space-y-1 text-sm text-gray-300">
//               <p className="flex items-center gap-1">
//                 <MapPin size={14} /> {employer.location}
//               </p>
//               <p className="flex items-center gap-1">
//                 <Users size={14} /> {employer.employees}
//               </p>
//               <p className="flex items-center gap-1">
//                 <Briefcase size={14} /> {employer.openPositions} vakansiya
//               </p>
//             </div>
//           </div>

//           {/* Aylana reyting */}
//           <div className="flex items-center justify-center">
//             <div className="flex flex-col items-center">
//               <CircularProgress value={employer.rating} />
//               <p className="mt-2 text-sm text-gray-400">Reyting</p>
//             </div>
//           </div>

//           {/* Video preview */}
//           {employer.video && (
//             <div
//               className="relative overflow-hidden cursor-pointer rounded-2xl group"
//               onClick={() => setVideoOpen(true)}
//             >
//               <img
//                 src={`https://img.youtube.com/vi/${employer.video}/hqdefault.jpg`}
//                 alt="video"
//                 className="object-cover w-full h-48 transition-transform duration-300 group-hover:scale-105"
//               />
//               <div className="absolute inset-0 flex items-center justify-center transition bg-black/40 group-hover:bg-black/60">
//                 <Play size={40} className="text-white opacity-90" />
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Galereya + Loyihalar */}
//         <div className="grid gap-8 md:grid-cols-2">
//           {/* ✅ Galereya hover rangi to‘g‘rilangan */}
//           {employer.gallery.length > 0 && (
//             <div>
//               <h2 className="mb-4 text-2xl font-semibold">Galereya</h2>
//               <div className="flex gap-4 pb-3 overflow-x-auto snap-x snap-mandatory scroll-pl-4">
//                 {employer.gallery.slice(0, 6).map((img, i) => (
//                   <div
//                     key={i}
//                     className="relative flex-shrink-0 h-40 overflow-hidden cursor-pointer w-60 rounded-2xl snap-start group"
//                     onClick={() => setSelectedImage(img)}
//                   >
//                     <img
//                       src={img}
//                       alt={`gallery-${i}`}
//                       className="object-cover w-full h-full transition-all duration-500 group-hover:scale-105"
//                     />
//                     {/* Hover qoramtir ko‘k fon effekti */}
//                     <div className="absolute inset-0 transition duration-500 bg-transparent group-hover:bg-[#1e293b]/70"></div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Loyihalar */}
//           {employer.projects && (
//             <div>
//               <h2 className="mb-4 text-2xl font-semibold">Loyihalar</h2>
//               <div className="space-y-4">
//                 {employer.projects.map((p, i) => (
//                   <div
//                     key={i}
//                     className="flex items-center gap-4 p-3 transition bg-white/10 rounded-2xl hover:bg-white/15"
//                   >
//                     <img
//                       src={p.image}
//                       alt={p.name}
//                       className="object-cover w-16 h-16 rounded-xl"
//                     />
//                     <div>
//                       <h3 className="text-lg font-semibold">{p.name}</h3>
//                       <p className="text-sm text-gray-400">{p.description}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Statistika */}
//         {employer.stats && (
//           <section>
//             <h2 className="mb-4 text-2xl font-semibold">Statistika</h2>
//             <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
//               <div className="p-4 bg-white/10 rounded-2xl">
//                 <p className="text-gray-400">Global mijozlar</p>
//                 <p className="text-2xl font-bold">
//                   {employer.stats.globalClients}
//                 </p>
//               </div>
//               <div className="p-4 bg-white/10 rounded-2xl">
//                 <p className="text-gray-400">Yillik daromad ($M)</p>
//                 <p className="text-2xl font-bold">
//                   {employer.stats.annualRevenue}
//                 </p>
//               </div>
//               <div className="p-4 bg-white/10 rounded-2xl">
//                 <p className="text-gray-400">Jahon reytingi</p>
//                 <p className="text-2xl font-bold">
//                   {employer.stats.globalRanking}
//                 </p>
//               </div>
//               <div className="p-4 bg-white/10 rounded-2xl">
//                 <p className="text-gray-400">Innovatsion loyihalar</p>
//                 <p className="text-2xl font-bold">
//                   {employer.stats.innovativeProjects}
//                 </p>
//               </div>
//             </div>
//           </section>
//         )}
//       </main>

//       {/* Full Image Modal */}
//       {selectedImage && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
//           <button
//             className="absolute text-3xl font-bold text-white top-5 right-8"
//             onClick={() => setSelectedImage(null)}
//           >
//             ×
//           </button>
//           <img
//             src={selectedImage}
//             alt="full"
//             className="object-contain max-h-[80vh] rounded-2xl"
//           />
//         </div>
//       )}

//       {/* Video Modal */}
//       {videoOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
//           <button
//             onClick={() => setVideoOpen(false)}
//             className="absolute text-3xl font-bold text-white top-5 right-8"
//           >
//             ×
//           </button>
//           <div className="w-full max-w-4xl">
//             <iframe
//               src={`https://www.youtube.com/embed/${employer.video}?autoplay=1`}
//               title="video"
//               className="w-full aspect-video rounded-2xl"
//               allowFullScreen
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }










// import React, { useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import {
//   ArrowLeft,
//   Users,
//   Briefcase,
//   MapPin,
//   Play,
// } from "lucide-react";
// import Header from "../components/Header";

// interface Project {
//   name: string;
//   image: string;
//   description: string;
// }

// interface Stats {
//   globalClients: number;
//   annualRevenue: number;
//   globalRanking: number;
//   innovativeProjects: number;
// }

// interface Employer {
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
//   projects?: Project[];
//   rating: number;
//   stats?: Stats;
// }

// interface Props {
//   employers: Employer[];
// }

// // ✅ Aylana progress bar komponenti
// const CircularProgress: React.FC<{ value: number }> = ({ value }) => {
//   const radius = 30;
//   const circumference = 2 * Math.PI * radius;
//   const offset = circumference - (value / 100) * circumference;

//   return (
//     <div className="relative flex items-center justify-center w-20 h-20">
//       <svg className="w-20 h-20 transform -rotate-90">
//         <circle
//           cx="40"
//           cy="40"
//           r={radius}
//           stroke="rgba(255,255,255,0.15)"
//           strokeWidth="6"
//           fill="transparent"
//         />
//         <circle
//           cx="40"
//           cy="40"
//           r={radius}
//           stroke="#22c55e"
//           strokeWidth="6"
//           fill="transparent"
//           strokeDasharray={circumference}
//           strokeDashoffset={offset}
//           strokeLinecap="round"
//         />
//       </svg>
//       <span className="absolute text-lg font-semibold text-white">
//         {value}%
//       </span>
//     </div>
//   );
// };

// export default function Detail({ employers }: Props) {
//   const { id } = useParams<{ id: string }>();
//   const navigate = useNavigate();
//   const [selectedImage, setSelectedImage] = useState<string | null>(null);
//   const [videoOpen, setVideoOpen] = useState(false);

//   const employer = employers.find((e) => e.id === id);

//   if (!employer) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-gray-950">
//         <p className="text-gray-400">Kompaniya topilmadi.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#0f172a] text-white">
//       <Header />

//       {/* Banner */}
//       <div
//         className="relative w-full bg-center bg-cover h-80 md:h-96"
//         style={{ backgroundImage: `url(${employer.banner})` }}
//       >
//         <button
//           onClick={() => navigate(-1)}
//           className="absolute flex items-center gap-1 px-3 py-1 text-white bg-blue-600 rounded-full top-4 left-4 hover:bg-blue-700"
//         >
//           <ArrowLeft size={18} /> Orqaga
//         </button>
//       </div>

//       {/* Main */}
//       <main className="max-w-6xl px-6 py-12 mx-auto space-y-12">
//         {/* Upper Info */}
//         <div className="grid items-center gap-8 md:grid-cols-3">
//           <div className="flex flex-col items-center md:items-start">
//             <img
//               src={employer.logo}
//               alt={employer.name}
//               className="object-cover shadow-lg w-28 h-28 rounded-2xl"
//             />
//             <h1 className="mt-4 text-3xl font-bold">{employer.name}</h1>
//             <p className="text-gray-400">{employer.industry}</p>
//             <div className="mt-3 space-y-1 text-sm text-gray-300">
//               <p className="flex items-center gap-1">
//                 <MapPin size={14} /> {employer.location}
//               </p>
//               <p className="flex items-center gap-1">
//                 <Users size={14} /> {employer.employees}
//               </p>
//               <p className="flex items-center gap-1">
//                 <Briefcase size={14} /> {employer.openPositions} vakansiya
//               </p>
//             </div>
//           </div>

//           {/* Aylana reyting */}
//           <div className="flex items-center justify-center">
//             <div className="flex flex-col items-center">
//               <CircularProgress value={employer.rating} />
//               <p className="mt-2 text-sm text-gray-400">Reyting</p>
//             </div>
//           </div>

//           {/* Video preview */}
//           {employer.video && (
//             <div
//               className="relative overflow-hidden cursor-pointer rounded-2xl group"
//               onClick={() => setVideoOpen(true)}
//             >
//               <img
//                 src={`https://img.youtube.com/vi/${employer.video}/hqdefault.jpg`}
//                 alt="video"
//                 className="object-cover w-full h-48 transition-transform duration-300 group-hover:scale-105"
//               />
//               <div className="absolute inset-0 flex items-center justify-center transition bg-black/40 group-hover:bg-black/60">
//                 <Play size={40} className="text-white opacity-90" />
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Galereya + Loyihalar yonma-yon */}
//         <div className="grid gap-8 md:grid-cols-2">
//           {/* ✅ Snap scroll bilan yangi Galereya */}
//           {employer.gallery.length > 0 && (
//             <div>
//               <h2 className="mb-4 text-2xl font-semibold">Galereya</h2>
//               <div className="flex gap-6 pb-4 overflow-x-auto snap-x snap-mandatory scroll-smooth">
//                 {employer.gallery.slice(0, 10).map((img, i) => (
//                   <div
//                     key={i}
//                     className="relative flex-shrink-0 overflow-hidden transition-transform duration-500 cursor-pointer w-72 h-44 rounded-2xl snap-center group"
//                     onClick={() => setSelectedImage(img)}
//                   >
//                     <img
//                       src={img}
//                       alt={`gallery-${i}`}
//                       className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
//                     />
//                     {/* Hover paytida qoramtir-ko‘k fon effekti */}
//                     <div className="absolute inset-0 transition duration-500 bg-transparent group-hover:bg-[#1e293b]/70"></div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Loyihalar */}
//           {employer.projects && (
//             <div>
//               <h2 className="mb-4 text-2xl font-semibold">Loyihalar</h2>
//               <div className="space-y-4">
//                 {employer.projects.map((p, i) => (
//                   <div
//                     key={i}
//                     className="flex items-center gap-4 p-3 transition bg-white/10 rounded-2xl hover:bg-white/15"
//                   >
//                     <img
//                       src={p.image}
//                       alt={p.name}
//                       className="object-cover w-16 h-16 rounded-xl"
//                     />
//                     <div>
//                       <h3 className="text-lg font-semibold">{p.name}</h3>
//                       <p className="text-sm text-gray-400">{p.description}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Stats */}
//         {employer.stats && (
//           <section>
//             <h2 className="mb-4 text-2xl font-semibold">Statistika</h2>
//             <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
//               <div className="p-4 bg-white/10 rounded-2xl">
//                 <p className="text-gray-400">Global mijozlar</p>
//                 <p className="text-2xl font-bold">
//                   {employer.stats.globalClients}
//                 </p>
//               </div>
//               <div className="p-4 bg-white/10 rounded-2xl">
//                 <p className="text-gray-400">Yillik daromad ($M)</p>
//                 <p className="text-2xl font-bold">
//                   {employer.stats.annualRevenue}
//                 </p>
//               </div>
//               <div className="p-4 bg-white/10 rounded-2xl">
//                 <p className="text-gray-400">Jahon reytingi</p>
//                 <p className="text-2xl font-bold">
//                   {employer.stats.globalRanking}
//                 </p>
//               </div>
//               <div className="p-4 bg-white/10 rounded-2xl">
//                 <p className="text-gray-400">Innovatsion loyihalar</p>
//                 <p className="text-2xl font-bold">
//                   {employer.stats.innovativeProjects}
//                 </p>
//               </div>
//             </div>
//           </section>
//         )}
//       </main>

//       {/* Modal: Full Image */}
//       {selectedImage && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
//           <button
//             className="absolute text-3xl font-bold text-white top-5 right-8"
//             onClick={() => setSelectedImage(null)}
//           >
//             ×
//           </button>
//           <img
//             src={selectedImage}
//             alt="full"
//             className="object-contain max-h-[80vh] rounded-2xl"
//           />
//         </div>
//       )}

//       {/* Modal: Video */}
//       {videoOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
//           <button
//             onClick={() => setVideoOpen(false)}
//             className="absolute text-3xl font-bold text-white top-5 right-8"
//           >
//             ×
//           </button>
//           <div className="w-full max-w-4xl">
//             <iframe
//               src={`https://www.youtube.com/embed/${employer.video}?autoplay=1`}
//               title="video"
//               className="w-full aspect-video rounded-2xl"
//               allowFullScreen
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }









import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Users,
  Briefcase,
  MapPin,
  Play,
} from "lucide-react";
import Header from "../components/Header";

interface Project {
  name: string;
  image: string;
  description: string;
}

interface Stats {
  globalClients: number;
  annualRevenue: number;
  globalRanking: number;
  innovativeProjects: number;
}

interface Employer {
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
  projects?: Project[];
  rating: number;
  stats?: Stats;
}

interface Props {
  employers: Employer[];
}

const CircularProgress: React.FC<{ value: number }> = ({ value }) => {
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center w-20 h-20">
      <svg className="w-20 h-20 transform -rotate-90">
        <circle
          cx="40"
          cy="40"
          r={radius}
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="6"
          fill="transparent"
        />
        <circle
          cx="40"
          cy="40"
          r={radius}
          stroke="#22c55e"
          strokeWidth="6"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute text-lg font-semibold text-white">
        {value}%
      </span>
    </div>
  );
};

export default function Detail({ employers }: Props) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);

  const employer = employers.find((e) => e.id === id);

  if (!employer) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-950">
        <p className="text-gray-400">Kompaniya topilmadi.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-white">
      <Header />

      <div
        className="relative w-full bg-center bg-cover h-80 md:h-96"
        style={{ backgroundImage: `url(${employer.banner})` }}
      >
        <button
          onClick={() => navigate(-1)}
          className="absolute flex items-center gap-1 px-3 py-1 text-white bg-blue-600 rounded-full top-4 left-4 hover:bg-blue-700"
        >
          <ArrowLeft size={18} /> Orqaga
        </button>
      </div>

      <main className="max-w-6xl px-6 py-12 mx-auto space-y-12">

        <div className="grid items-center gap-8 md:grid-cols-3">

          <div className="flex flex-col items-center md:items-start">
            <img
              src={employer.logo}
              alt={employer.name}
              className="object-cover shadow-lg w-28 h-28 rounded-2xl"
            />
            <h1 className="mt-4 text-3xl font-bold">{employer.name}</h1>
            <p className="text-gray-400">{employer.industry}</p>
            <div className="mt-3 space-y-1 text-sm text-gray-300">
              <p className="flex items-center gap-1">
                <MapPin size={14} /> {employer.location}
              </p>
              <p className="flex items-center gap-1">
                <Users size={14} /> {employer.employees}
              </p>
              <p className="flex items-center gap-1">
                <Briefcase size={14} /> {employer.openPositions} vakansiya
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="flex flex-col items-center">
              <CircularProgress value={employer.rating} />
              <p className="mt-2 text-sm text-gray-400">Reyting</p>
            </div>
          </div>

        
  {/* ✅ VIDEO BLOCK FIXED */}
{employer.video && (
  <div className="w-full mb-6 overflow-hidden rounded-2xl">
    <iframe
  className="w-full aspect-video rounded-2xl"
  src={`https://www.youtube.com/embed/${employer.video}`}
  title="Company Video"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
></iframe>

  </div>
)}
</div>

        {/* Gallery + Projects */}
        <div className="grid gap-8 md:grid-cols-2">

          {employer.gallery.length > 0 && (
            <div>
              <h2 className="mb-4 text-2xl font-semibold">Galereya</h2>

              <div className="flex gap-6 pb-4 overflow-x-auto snap-x snap-mandatory scroll-smooth">
                {employer.gallery.slice(0, 10).map((img, i) => (
                  <div
                    key={i}
                    className="relative flex-shrink-0 overflow-hidden cursor-pointer w-72 h-44 rounded-2xl snap-center group"
                    onClick={() => setSelectedImage(img)}
                  >
                    <img src={img} className="object-cover w-full h-full duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-transparent group-hover:bg-[#1e293b]/70 duration-500"></div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {employer.projects && (
            <div>
              <h2 className="mb-4 text-2xl font-semibold">Loyihalar</h2>
              <div className="space-y-4">
                {employer.projects.map((p, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 duration-200 bg-white/10 hover:bg-white/20 rounded-2xl">
                    <img src={p.image} className="object-cover w-16 h-16 rounded-xl" />
                    <div>
                      <h3 className="text-lg font-semibold">{p.name}</h3>
                      <p className="text-sm text-gray-400">{p.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {employer.stats && (
          <section>
            <h2 className="mb-4 text-2xl font-semibold">Statistika</h2>
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              <div className="p-4 bg-white/10 rounded-2xl">
                <p className="text-gray-400">Global mijozlar</p>
                <p className="text-2xl font-bold">{employer.stats.globalClients}</p>
              </div>
              <div className="p-4 bg-white/10 rounded-2xl">
                <p className="text-gray-400">Yillik daromad ($M)</p>
                <p className="text-2xl font-bold">{employer.stats.annualRevenue}</p>
              </div>
              <div className="p-4 bg-white/10 rounded-2xl">
                <p className="text-gray-400">Jahon reytingi</p>
                <p className="text-2xl font-bold">{employer.stats.globalRanking}</p>
              </div>
              <div className="p-4 bg-white/10 rounded-2xl">
                <p className="text-gray-400">Innovatsion loyihalar</p>
                <p className="text-2xl font-bold">{employer.stats.innovativeProjects}</p>
              </div>
            </div>
          </section>
        )}
      </main>

      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
          <button className="absolute text-3xl text-white top-5 right-8" onClick={() => setSelectedImage(null)}>
            ×
          </button>
          <img src={selectedImage} className="object-contain max-h-[80vh] rounded-2xl" />
        </div>
      )}
    </div>
  
  );
}
