// import React, { useState } from 'react';
// import { useNavigate, useSearchParams } from 'react-router-dom';
// import Header from '../components/Header';
// import { useAuth } from '../contexts/AuthContext';
// import { useLanguage } from '../contexts/LanguageContext';
// export default function Auth() {
//   const [searchParams] = useSearchParams();
//   const mode = searchParams.get('mode') || 'login';
//   const {
//     t
//   } = useLanguage();
//   const {
//     login,
//     signup
//   } = useAuth();
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     password: '',
//     role: 'jobseeker',
//     location: ''
//   });
//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (mode === 'login') {
//       await login(formData.email, formData.password);
//       navigate('/dashboard');
//     } else {
//       await signup(formData);
//       navigate('/dashboard');
//     }
//   };
//   return <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
//       <Header />
//       <main className="container px-4 pt-24 pb-12 mx-auto">
//         <div className="max-w-md p-6 mx-auto bg-white rounded-lg shadow dark:bg-gray-800">
//           <h1 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
//             {mode === 'login' ? t('login') : t('signUp')}
//           </h1>
//           <form onSubmit={handleSubmit}>
//             {mode === 'signup' && <>
//                 <div className="mb-4">
//                   <label className="block mb-2 text-gray-700 dark:text-gray-300">
//                     {t('firstName')}
//                   </label>
//                   <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white" required />
//                 </div>
//                 <div className="mb-4">
//                   <label className="block mb-2 text-gray-700 dark:text-gray-300">
//                     {t('lastName')}
//                   </label>
//                   <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white" required />
//                 </div>
//               </>}
//             <div className="mb-4">
//               <label className="block mb-2 text-gray-700 dark:text-gray-300">
//                 {t('email')}
//               </label>
//               <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white" required />
//             </div>
//             <div className="mb-4">
//               <label className="block mb-2 text-gray-700 dark:text-gray-300">
//                 {t('password')}
//               </label>
//               <input type="password" name="password" value={formData.password} onChange={handleChange} className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white" required />
//             </div>
//             {mode === 'signup' && <>
//                 <div className="mb-4">
//                   <label className="block mb-2 text-gray-700 dark:text-gray-300">
//                     {t('role')}
//                   </label>
//                   <select name="role" value={formData.role} onChange={handleChange} className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white">
//                     <option value="jobseeker">{t('jobSeeker')}</option>
//                     <option value="employer">{t('employer')}</option>
//                   </select>
//                 </div>
//                 <div className="mb-6">
//                   <label className="block mb-2 text-gray-700 dark:text-gray-300">
//                     {t('location')}
//                   </label>
//                   <input type="text" name="location" value={formData.location} onChange={handleChange} className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white" required />
//                 </div>
//               </>}
//             <button type="submit" className="w-full px-4 py-2 font-medium text-white transition bg-blue-600 rounded-lg hover:bg-blue-700">
//               {mode === 'login' ? t('login') : t('signUp')}
//             </button>
//           </form>
//         </div>
//       </main>
//     </div>;
// }




import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

export default function Auth() {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode') || 'login';
  const { t } = useLanguage();
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  // Form holati
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'jobseeker',
    location: ''
  });

  // Formni boshqarish
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

 // Formni yuborish
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    if (mode === 'login') {
      const user = await login(formData.email, formData.password);

      // login bo‘lgandan keyin user roli bo‘yicha yo‘naltiramiz
      if (user?.role === 'employer') {
        navigate('/employers');
      } else {
        navigate('/jobs');
      }
    } else {
      const newUser = await signup(formData);

      // signup bo‘lganda ham — roli bo‘yicha
      if (newUser?.role === 'employer') {
        navigate('/employers');
      } else {
        navigate('/jobs');
      }
    }

    // Formni tozalaymiz
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      role: 'jobseeker',
      location: ''
    });

  } catch (error) {
    console.error('Auth error:', error);
    alert('Login yoki ro‘yxatdan o‘tishda xatolik yuz berdi!');
  }
};


  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      <main className="container px-4 pt-24 pb-12 mx-auto">
        <div className="max-w-md p-8 mx-auto bg-white border border-gray-200 shadow-xl rounded-2xl dark:bg-gray-800 dark:border-gray-700">
          <h1 className="mb-6 text-3xl font-bold text-center text-gray-900 dark:text-white">
            {mode === 'login' ? t('login') : t('signUp')}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* SIGN UP FIELDS */}
            {mode === 'signup' && (
              <>
                <div>
                  <label className="block mb-1 text-gray-700 dark:text-gray-300">
                    {t('firstName')}
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg outline-none dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block mb-1 text-gray-700 dark:text-gray-300">
                    {t('lastName')}
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg outline-none dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </>
            )}

            {/* EMAIL */}
            <div>
              <label className="block mb-1 text-gray-700 dark:text-gray-300">
                {t('email')}
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg outline-none dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block mb-1 text-gray-700 dark:text-gray-300">
                {t('password')}
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg outline-none dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* ROLE & LOCATION */}
            {mode === 'signup' && (
              <>
                <div>
                  <label className="block mb-1 text-gray-700 dark:text-gray-300">
                    {t('role')}
                  </label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg outline-none dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="jobseeker">{t('jobSeeker')}</option>
                    <option value="employer">{t('employer')}</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1 text-gray-700 dark:text-gray-300">
                    {t('location')}
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg outline-none dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </>
            )}

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="w-full px-4 py-3 mt-2 font-bold text-white transition-all bg-blue-600 rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-400"
            >
              {mode === 'login' ? t('login') : t('signUp')}
            </button>

            {/* SWITCH BETWEEN LOGIN/SIGNUP */}
            <p className="text-sm text-center text-gray-600 dark:text-gray-400">
              {mode === 'login' ? (
                <>
                  {t('noAccount')}{' '}
                  <a
                    href="/auth?mode=signup"
                    className="font-medium text-blue-600 hover:underline"
                  >
                    {t('signUp')}
                  </a>
                </>
              ) : (
                <>
                  {t('haveAccount')}{' '}
                  <a
                    href="/auth?mode=login"
                    className="font-medium text-blue-600 hover:underline"
                  >
                    {t('login')}
                  </a>
                </>
              )}
            </p>
          </form>
        </div>
      </main>
    </div>
  );
}
