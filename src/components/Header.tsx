// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { BriefcaseIcon, MoonIcon, SunIcon, GlobeIcon } from 'lucide-react';
// import { useTheme } from '../contexts/ThemeContext';
// import { useLanguage } from '../contexts/LanguageContext';
// import { useAuth } from '../contexts/AuthContext';
// import { motion } from 'framer-motion';

// export default function Header() {
//   const { theme, toggleTheme } = useTheme();
//   const { language, setLanguage, t } = useLanguage();
//   const { isAuthenticated, logout } = useAuth();
//   const navigate = useNavigate();
//   const [langOpen, setLangOpen] = useState(false);

//   const handleLogout = () => {
//     logout();
//     navigate('/');
//   };

//   return (
//     <header className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200 shadow-sm bg-white/90 dark:bg-black/90 backdrop-blur-xl dark:border-gray-800">
//       <div className="container px-4 mx-auto">
//         <div className="flex items-center justify-between h-20">
//           {/* Logo va JobPortal so'zi */}
//           <Link to="/" className="flex items-center gap-2">
//             <div className="flex items-center gap-3">
//               <div className="flex items-center justify-center w-10 h-10 bg-black dark:bg-white rounded-xl">
//                 <BriefcaseIcon className="w-6 h-6 text-white dark:text-black" />
//               </div>
//               <span className="text-2xl font-black text-black dark:text-white">
//                 JobPortal
//               </span>
//             </div>
//           </Link>

//           {/* Navbar faqat autentifikatsiyadan keyin */}
//           {isAuthenticated && (
//             <nav className="items-center hidden gap-8 md:flex">
//               <Link
//                 to="/"
//                 className="font-medium text-gray-700 transition dark:text-gray-300 hover:text-black dark:hover:text-white"
//               >
//                 {t('home')}
//               </Link>
//               <Link
//                 to="/jobs"
//                 className="font-medium text-gray-700 transition dark:text-gray-300 hover:text-black dark:hover:text-white"
//               >
//                 {t('jobs')}
//               </Link>
//               <Link
//                 to="/employers"
//                 className="font-medium text-gray-700 transition dark:text-gray-300 hover:text-black dark:hover:text-white"
//               >
//                 {t('employers')}
//               </Link>
//               <Link
//                 to="/dashboard"
//                 className="font-medium text-gray-700 transition dark:text-gray-300 hover:text-black dark:hover:text-white"
//               >
//                 Ma'lumotlar
//               </Link>
//               <Link
//                 to="/messages"
//                 className="font-medium text-gray-700 transition dark:text-gray-300 hover:text-black dark:hover:text-white"
//               >
//                 Messages
//               </Link>
//             </nav>
//           )}

//           {/* Action buttons */}
//           <div className="flex items-center gap-4">
//             {/* Theme toggle */}
//             <motion.button
//               whileHover={{ scale: 1.1, rotate: 180 }}
//               whileTap={{ scale: 0.9 }}
//               transition={{ duration: 0.3 }}
//               onClick={toggleTheme}
//               className="p-3 text-black bg-gray-100 border border-gray-200 rounded-xl dark:bg-gray-900 dark:text-white dark:border-gray-800"
//             >
//               {theme === 'light' ? (
//                 <MoonIcon className="w-5 h-5" />
//               ) : (
//                 <SunIcon className="w-5 h-5" />
//               )}
//             </motion.button>

//             {/* Language selector */}
//             <div className="relative">
//               <motion.button
//                 whileHover={{ scale: 1.1 }}
//                 whileTap={{ scale: 0.9 }}
//                 onClick={() => setLangOpen(!langOpen)}
//                 className="flex items-center gap-2 p-3 text-black bg-gray-100 border border-gray-200 rounded-xl dark:bg-gray-900 dark:text-white dark:border-gray-800"
//               >
//                 <GlobeIcon className="w-5 h-5" />
//                 <span className="text-sm font-bold uppercase">{language}</span>
//               </motion.button>

//               {langOpen && (
//                 <motion.div
//                   initial={{ opacity: 0, y: -10, scale: 0.95 }}
//                   animate={{ opacity: 1, y: 0, scale: 1 }}
//                   className="absolute right-0 mt-2 overflow-hidden bg-white border border-gray-200 shadow-2xl dark:bg-gray-900 rounded-xl dark:border-gray-800"
//                 >
//                   {(['uz', 'ru', 'en'] as const).map((lang) => (
//                     <motion.button
//                       key={lang}
//                       whileHover={{ backgroundColor: 'rgba(0, 0, 0, 0.05)' }}
//                       onClick={() => {
//                         setLanguage(lang);
//                         setLangOpen(false);
//                       }}
//                       className="block w-full px-6 py-3 font-medium text-left text-black dark:text-white"
//                     >
//                       {lang.toUpperCase()}
//                     </motion.button>
//                   ))}
//                 </motion.div>
//               )}
//             </div>

//             {/* Auth buttons */}
//             {isAuthenticated ? (
//               <motion.button
//                 whileHover={{ scale: 1.05, y: -2 }}
//                 whileTap={{ scale: 0.95 }}
//                 onClick={handleLogout}
//                 className="px-6 py-3 font-bold text-white bg-gray-900 border border-gray-900 rounded-xl dark:bg-gray-100 dark:text-black dark:border-gray-100"
//               >
//                 Logout
//               </motion.button>
//             ) : (
//               <>
//                 <Link to="/auth">
//                   <motion.button
//                     whileHover={{ scale: 1.05, y: -2 }}
//                     whileTap={{ scale: 0.95 }}
//                     className="px-6 py-3 font-bold text-black bg-gray-100 border border-gray-200 rounded-xl dark:bg-gray-900 dark:text-white dark:border-gray-800"
//                   >
//                     {t('login')}
//                   </motion.button>
//                 </Link>
//                 <Link to="/auth?mode=signup">
//                   <motion.button
//                     whileHover={{ scale: 1.05, y: -2 }}
//                     whileTap={{ scale: 0.95 }}
//                     className="px-6 py-3 font-bold text-white bg-black rounded-xl dark:bg-white dark:text-black"
//                   >
//                     {t('signUp')}
//                   </motion.button>
//                 </Link>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }




import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BriefcaseIcon, MoonIcon, SunIcon, GlobeIcon, UserIcon, LogOutIcon, LayoutDashboardIcon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const [langOpen, setLangOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200 shadow-sm bg-white/90 dark:bg-black/90 backdrop-blur-xl dark:border-gray-800">
      <div className="container px-4 mx-auto">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-black dark:bg-white rounded-xl">
                <BriefcaseIcon className="w-6 h-6 text-white dark:text-black" />
              </div>
              <span className="text-2xl font-black text-black dark:text-white">
                JobPortal
              </span>
            </div>
          </Link>

          {/* Navbar */}
          {isAuthenticated && (
            <nav className="items-center hidden gap-8 md:flex">
              <Link to="/" className="font-medium text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white">
                {t('home')}
              </Link>
              <Link to="/jobs" className="font-medium text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white">
                {t('jobs')}
              </Link>
              <Link to="/employers" className="font-medium text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white">
                {t('employers')}
              </Link>
              <Link to="/dashboard" className="font-medium text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white">
                {t("Ma'lumotlar")}
              </Link>
              <Link to="/messages" className="font-medium text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white">
                {t('messages')}
              </Link>
            </nav>
          )}

          {/* Right side */}
          <div className="flex items-center gap-4">
            {/* Theme toggle */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={toggleTheme}
              className="p-3 text-black bg-gray-100 border border-gray-200 rounded-xl dark:bg-gray-900 dark:text-white dark:border-gray-800"
            >
              {theme === 'light' ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
            </motion.button>

            {/* Language selector */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-2 p-3 text-black bg-gray-100 border border-gray-200 rounded-xl dark:bg-gray-900 dark:text-white dark:border-gray-800"
              >
                <GlobeIcon className="w-5 h-5" />
                <span className="text-sm font-bold uppercase">{language}</span>
              </motion.button>

              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="absolute right-0 mt-2 overflow-hidden bg-white border border-gray-200 shadow-2xl dark:bg-gray-900 rounded-xl dark:border-gray-800"
                >
                  {(['uz', 'ru', 'en'] as const).map((lang) => (
                    <motion.button
                      key={lang}
                      whileHover={{ backgroundColor: 'rgba(0, 0, 0, 0.05)' }}
                      onClick={() => {
                        setLanguage(lang);
                        setLangOpen(false);
                      }}
                      className="block w-full px-6 py-3 font-medium text-left text-black dark:text-white"
                    >
                      {lang.toUpperCase()}
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Auth or Profile */}
            {isAuthenticated ? (
              <div className="relative">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center justify-center w-10 h-10 font-bold text-white bg-blue-600 rounded-full dark:bg-white dark:text-black"
                >
                  {user?.firstName?.[0]?.toUpperCase() || 'U'}
                </motion.button>

                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="absolute right-0 w-56 mt-2 overflow-hidden bg-white border border-gray-200 shadow-2xl dark:bg-gray-900 rounded-xl dark:border-gray-800"
                  >
                    <div className="p-4 border-b border-gray-100 dark:border-gray-800">
                      <p className="font-bold text-gray-900 dark:text-white">{user?.firstName} {user?.lastName}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email}</p>
                    </div>
                    <div className="flex flex-col">
                      <Link to="/dashboard" className="flex items-center gap-2 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">
                        <LayoutDashboardIcon className="w-4 h-4" /> Ma'lumotlar
                      </Link>
                      <Link to="/profile" className="flex items-center gap-2 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">
                        <UserIcon className="w-4 h-4" /> Profile
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                      >
                        <LogOutIcon className="w-4 h-4" /> Logout
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            ) : (
              <>
                <Link to="/auth">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 font-bold text-black bg-gray-100 border border-gray-200 rounded-xl dark:bg-gray-900 dark:text-white dark:border-gray-800"
                  >
                    {t('login')}
                  </motion.button>
                </Link>
                <Link to="/auth?mode=signup">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 font-bold text-white bg-black rounded-xl dark:bg-white dark:text-black"
                  >
                    {t('signUp')}
                  </motion.button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
