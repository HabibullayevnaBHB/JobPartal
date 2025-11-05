import React from 'react';
import { motion } from 'framer-motion';
import { Navigate } from 'react-router-dom';
import { BriefcaseIcon, TrendingUpIcon, MessageSquareIcon, EyeIcon, BookmarkIcon, MapPinIcon, ClockIcon } from 'lucide-react';
import Header from '../components/Header';
import { useAuth } from '../contexts/AuthContext';
export default function Dashboard() {
  const {
    isAuthenticated,
    user
  } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/auth" />;
  }
  const stats = [{
    label: 'Ariza yuborilgan',
    value: '12',
    icon: BriefcaseIcon,
    color: 'blue'
  }, {
    label: "Profil ko'rilgan",
    value: '45',
    icon: EyeIcon,
    color: 'green'
  }, {
    label: 'Saqlanganlar',
    value: '8',
    icon: BookmarkIcon,
    color: 'purple'
  }, {
    label: 'Yangi xabarlar',
    value: '3',
    icon: MessageSquareIcon,
    color: 'red'
  }];
  const recommendedJobs = [{
    id: 1,
    title: 'Senior Frontend Developer',
    company: 'Tech Solutions Uzbekistan',
    location: 'Toshkent',
    type: "To'liq vaqt",
    salary: '$2000-3000',
    posted: '2 kun oldin',
    logo: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=100&h=100&fit=crop'
  }, {
    id: 2,
    title: 'UX/UI Designer',
    company: 'Creative Agency',
    location: 'Samarqand',
    type: 'Masofaviy',
    salary: '$1500-2500',
    posted: '3 kun oldin',
    logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop'
  }, {
    id: 3,
    title: 'Product Manager',
    company: 'Global Systems',
    location: 'Toshkent',
    type: 'Gibrid',
    salary: '$2500-3500',
    posted: '1 hafta oldin',
    logo: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=100&h=100&fit=crop'
  }];
  const recentActivity = [{
    action: 'Ariza yubordi',
    job: 'Frontend Developer',
    company: 'Tech Solutions',
    time: '2 soat oldin'
  }, {
    action: "Profil ko'rildi",
    job: 'UX Designer',
    company: 'Creative Agency',
    time: '5 soat oldin'
  }, {
    action: 'Xabar keldi',
    job: 'Product Manager',
    company: 'Global Systems',
    time: '1 kun oldin'
  }];
  return <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-blue-950">
      <Header />
      <main className="container mx-auto px-4 pt-24 pb-12">
        {/* Welcome Section */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Xush kelibsiz, {user?.firstName}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Bugungi faoliyatingiz va tavsiya etilgan ish o'rinlari
          </p>
        </motion.div>
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => <motion.div key={index} initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: index * 0.1
        }} whileHover={{
          y: -5
        }} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-${stat.color}-100 dark:bg-${stat.color}-900 rounded-xl flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}-600 dark:text-${stat.color}-400`} />
                </div>
                <TrendingUpIcon className="w-5 h-5 text-green-500" />
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {stat.label}
              </div>
            </motion.div>)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recommended Jobs */}
          <motion.div initial={{
          opacity: 0,
          x: -20
        }} animate={{
          opacity: 1,
          x: 0
        }} className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Tavsiya etilgan ish o'rinlari
              </h2>
              <div className="space-y-4">
                {recommendedJobs.map(job => <motion.div key={job.id} whileHover={{
                scale: 1.02
              }} className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 hover:shadow-md transition">
                    <div className="flex items-start gap-4">
                      <img src={job.logo} alt={job.company} className="w-16 h-16 rounded-lg object-cover" />
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                          {job.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-3">
                          {job.company}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          <span className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                            <MapPinIcon className="w-4 h-4" />
                            {job.location}
                          </span>
                          <span className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                            <ClockIcon className="w-4 h-4" />
                            {job.type}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                            {job.salary}
                          </span>
                          <span className="text-sm text-gray-500 dark:text-gray-500">
                            {job.posted}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <button className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition">
                        Ariza yuborish
                      </button>
                      <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                        <BookmarkIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      </button>
                    </div>
                  </motion.div>)}
              </div>
            </div>
          </motion.div>
          {/* Recent Activity */}
          <motion.div initial={{
          opacity: 0,
          x: 20
        }} animate={{
          opacity: 1,
          x: 0
        }} className="space-y-6">
            {/* Profile Completion */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Profil to'ldirilishi
              </h3>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600 dark:text-gray-400">
                    75% tayyor
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-medium">
                    25% qoldi
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{
                  width: '75%'
                }}></div>
                </div>
              </div>
              <button className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition">
                Profilni to'ldirish
              </button>
            </div>
            {/* Recent Activity */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                So'nggi faoliyat
              </h3>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900 dark:text-white font-medium">
                        {activity.action}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {activity.job} - {activity.company}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        {activity.time}
                      </p>
                    </div>
                  </div>)}
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>;
}