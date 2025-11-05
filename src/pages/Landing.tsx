// ko'p so'raladigan savollar

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { SearchIcon, BriefcaseIcon, ShieldCheckIcon, MessageSquareIcon, TrendingUpIcon, CheckCircleIcon, ArrowRightIcon, SparklesIcon, StarIcon, UsersIcon, BuildingIcon, NewspaperIcon, ChevronRightIcon, ChevronDownIcon, GlobeIcon, TrophyIcon, PlusIcon, MinusIcon } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Star } from "lucide-react";




export default function Landing({ Testimonials = [] }) {
    const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    rating: 0,
    company: "",
    position: "",
    quote: "",
    image: null
  });

  
  const {
    t
  } = useLanguage();
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const stats = [{
    label: t('companies'),
    value: '200+',
    icon: BriefcaseIcon
  }, {
    label: t('jobListings'),
    value: '1,500+',
    icon: TrendingUpIcon
  }, {
    label: t('activeUsers'),
    value: '5,000+',
    icon: ShieldCheckIcon
  }];
  const features = [{
    icon: SearchIcon,
    title: t('easyJobSearch'),
    description: t('easyJobSearchDesc')
  }, {
    icon: ShieldCheckIcon,
    title: t('verifiedEmployers'),
    description: t('verifiedEmployersDesc')
  }, {
    icon: BriefcaseIcon,
    title: t('securePlatform'),
    description: t('securePlatformDesc')
  }, {
    icon: MessageSquareIcon,
    title: t('realTimeChat'),
    description: t('realTimeChatDesc')
  }];
  const benefits = ['Professional CV builder', 'Direct employer messaging', 'Interview scheduling', 'Salary insights', 'Career guidance', 'Job alerts'];
  const testimonials = [{
    name: 'Aziza Karimova',
    position: 'UX/UI Designer',
    company: 'Tech Solutions',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&h=300&fit=crop',
    quote: "JobPortal orqali men o'z sohamdagi eng yaxshi kompaniyalardan birida ish topdim. Platformadagi qulayliklar va imkoniyatlar juda ajoyib!",
    rating: 5
  }, {
    name: 'Bobur Aliyev',
    position: 'Frontend Developer',
    company: 'Digital Agency',
    image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=300&h=300&fit=crop',
    quote: "Bir necha kun ichida menga mos keladigan bir nechta takliflar olishga muvaffaq bo'ldim. Juda ham qulay va samarali platforma.",
    rating: 5
  }, {
    name: 'Dilnoza Rahimova',
    position: 'Marketing Manager',
    company: 'Global Media',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop',
    quote: "Ish qidirishda JobPortal menga eng ko'p yordam berdi. Professional CV yaratish va intervyularga tayyorlanish uchun ajoyib imkoniyatlar mavjud.",
    rating: 4
  }];
  const partners = [{
    name: 'Tech Solutions',
    logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=100&fit=crop'
  }, {
    name: 'Global Systems',
    logo: 'https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=200&h=100&fit=crop'
  }, {
    name: 'Creative Agency',
    logo: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=200&h=100&fit=crop'
  }, {
    name: 'Digital Innovations',
    logo: 'https://images.unsplash.com/photo-1581287053822-fd7bf4f4bfec?w=200&h=100&fit=crop'
  }, {
    name: 'Future Technologies',
    logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=100&fit=crop'
  }];
  const faqs = [{
    question: "JobPortal'dan qanday foydalanishim mumkin?",
    answer: "JobPortal'dan foydalanish uchun ro'yxatdan o'tib, o'z profilingizni to'ldiring. So'ngra ish qidirish, kompaniyalar bilan bog'lanish va arizalar yuborish imkoniyatlariga ega bo'lasiz."
  }, {
    question: "Ro'yxatdan o'tish bepulmi?",
    answer: "Ha, platformadan asosiy foydalanish mutlaqo bepul. Premium xizmatlar uchun to'lov mavjud, lekin ular ixtiyoriy."
  }, {
    question: "Qanday qilib ish beruvchi sifatida ro'yxatdan o'tishim mumkin?",
    answer: "Ro'yxatdan o'tish jarayonida 'Ish beruvchi' rolini tanlang va kompaniya ma'lumotlarini to'ldiring. Sizning akkauntingiz tasdiqlangandan so'ng, ish e'lonlarini joylashtirishingiz mumkin."
  }, {
    question: 'Qancha vaqt ichida ish topishim mumkin?',
    answer: "Bu sizning malaka va tajribangizga bog'liq, lekin foydalanuvchilarimizning 70% birinchi oy ichida ish topishga muvaffaq bo'lishadi."
  }, {
    question: 'Platformada qanday ish turlari mavjud?',
    answer: "JobPortal'da turli sohalardagi ishlar mavjud: IT, marketing, moliya, ta'lim, sog'liqni saqlash va boshqalar. To'liq va masofaviy ish o'rinlari ham bor."
  }];
  const blogs = [{
    title: "Zamonaviy CV yaratish bo'yicha maslahatlar",
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&h=400&fit=crop',
    date: '12 May, 2023',
    category: 'Karyera',
    excerpt: "Zamonaviy ish bozoridagi raqobat kuchayib bormoqda. Shuning uchun CV'ingiz ajralib turishi muhim..."
  }, {
    title: 'Masofaviy ishlash: afzalliklar va kamchiliklar',
    image: 'https://images.unsplash.com/photo-1593642634367-d91a135587b5?w=600&h=400&fit=crop',
    date: '5 Iyun, 2023',
    category: 'Ish uslubi',
    excerpt: 'Masofaviy ishlash tobora ommalashib bormoqda. Bu ish shaklining qanday ijobiy va salbiy tomonlari bor...'
  }, {
    title: 'Intervyuga qanday tayyorlanish kerak',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=400&fit=crop',
    date: '20 Iyul, 2023',
    category: 'Maslahatlar',
    excerpt: 'Intervyu - ish topish jarayonidagi eng muhim bosqichlardan biri. Muvaffaqiyatli intervyu uchun...'
  }];
  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };
  return <div className="w-full min-h-screen bg-white dark:bg-black">
      <Header />
      {/* Hero Section */}
      <section className="relative px-4 pt-32 pb-24 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div animate={{
          scale: [1, 1.3, 1],
          rotate: [0, 180, 0],
          x: [0, 100, 0]
        }} transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut'
        }} className="absolute rounded-full top-20 right-20 w-96 h-96 bg-gradient-to-br from-gray-200/30 to-gray-300/30 dark:from-gray-800/30 dark:to-gray-700/30 blur-3xl" />
          <motion.div animate={{
          scale: [1.2, 1, 1.2],
          rotate: [180, 0, 180],
          x: [0, -100, 0]
        }} transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut'
        }} className="absolute bottom-20 left-20 w-[32rem] h-[32rem] bg-gradient-to-tl from-gray-300/30 to-gray-200/30 dark:from-gray-700/30 dark:to-gray-800/30 rounded-full blur-3xl" />
          {/* Floating particles */}
          {[...Array(20)].map((_, i) => <motion.div key={i} animate={{
          y: [0, -30, 0],
          opacity: [0.2, 0.5, 0.2]
        }} transition={{
          duration: 3 + i * 0.2,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: i * 0.1
        }} className="absolute w-2 h-2 bg-gray-400 rounded-full dark:bg-gray-600" style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`
        }} />)}
        </div>
        <div className="container relative z-10 mx-auto">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 1
        }} className="max-w-5xl mx-auto text-center">
            <motion.div initial={{
            opacity: 0,
            scale: 0.8
          }} animate={{
            opacity: 1,
            scale: 1
          }} transition={{
            delay: 0.2,
            type: 'spring',
            stiffness: 200
          }} className="inline-flex items-center gap-2 px-6 py-3 mb-8 text-sm font-bold text-white bg-black border border-gray-200 rounded-full shadow-2xl dark:bg-white dark:text-black dark:border-gray-800">
              <motion.div animate={{
              rotate: 360
            }} transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'linear'
            }}>
                <SparklesIcon className="w-4 h-4" />
              </motion.div>
              #1 Job Platform in Uzbekistan
            </motion.div>
            <motion.h1 initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.3,
            duration: 0.8
          }} className="mb-8 font-black tracking-tight text-black text-7xl md:text-8xl dark:text-white">
              {t('heroTitle')}
            </motion.h1>
            <motion.p initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.4,
            duration: 0.8
          }} className="mb-12 text-xl font-light leading-relaxed text-gray-600 md:text-2xl dark:text-gray-400">
              {t('heroSubtitle')}
            </motion.p>
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.5
          }} className="flex flex-col items-center justify-center gap-6 sm:flex-row">
              <motion.button whileHover={{
              scale: 1.05,
              y: -5
            }} whileTap={{
              scale: 0.95
            }} animate={{
              boxShadow: ['0 0 0 0 rgba(0, 0, 0, 0.1)', '0 0 0 20px rgba(0, 0, 0, 0)']
            }} transition={{
              boxShadow: {
                duration: 1.5,
                repeat: Infinity
              }
            }} onClick={() => navigate('/auth?mode=signup')} className="flex items-center gap-3 px-12 py-5 text-lg font-bold text-white transition-all bg-black shadow-2xl dark:bg-white dark:text-black rounded-2xl group">
                {t('getStarted')}
                <motion.div animate={{
                x: [0, 5, 0]
              }} transition={{
                duration: 1,
                repeat: Infinity
              }}>
                  <ArrowRightIcon className="w-5 h-5" />
                </motion.div>
              </motion.button>
              <motion.button whileHover={{
              scale: 1.05,
              y: -5
            }} whileTap={{
              scale: 0.95
            }} onClick={() => navigate('/jobs')} className="px-12 py-5 text-lg font-bold text-black transition-all bg-white border-2 border-gray-900 shadow-2xl dark:bg-gray-900 dark:text-white rounded-2xl dark:border-gray-100">
                Browse Jobs
              </motion.button>
            </motion.div>
          </motion.div>
          {/* Stats */}
          <motion.div initial={{
          opacity: 0,
          y: 40
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.7
        }} className="grid grid-cols-1 gap-8 mt-32 md:grid-cols-3">
            {stats.map((stat, index) => <motion.div key={index} initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.8 + index * 0.1
          }} whileHover={{
            y: -15,
            scale: 1.03,
            rotate: [0, -2, 2, 0]
          }} className="relative group">
                <motion.div animate={{
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.2, 0.1]
            }} transition={{
              duration: 3,
              repeat: Infinity,
              delay: index * 0.2
            }} className="absolute inset-0 bg-gray-900 dark:bg-gray-100 rounded-3xl blur-xl" />
                <div className="relative p-10 border border-gray-200 shadow-2xl bg-gray-50 dark:bg-gray-900 backdrop-blur-xl rounded-3xl dark:border-gray-800">
                  <motion.div whileHover={{
                rotate: 30,
                scale: 1.2
              }} transition={{
                duration: 0.6
              }} className="flex items-center justify-center w-20 h-20 mb-8 bg-black shadow-lg dark:bg-white rounded-2xl">
                    <stat.icon className="w-10 h-10 text-white dark:text-black" />
                  </motion.div>
                  <div className="mb-4 text-6xl font-black text-black dark:text-white">
                    {stat.value}
                  </div>
                  <div className="text-lg font-medium text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              </motion.div>)}
          </motion.div>
        </div>
      </section>
      {/* Features Section */}
      <section className="relative px-4 py-32 bg-gray-50 dark:bg-gray-950">
        <div className="container mx-auto">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="mb-24 text-center">
            <motion.h2 whileInView={{
            scale: [0.9, 1]
          }} viewport={{
            once: true
          }} className="mb-8 text-6xl font-black text-black md:text-7xl dark:text-white">
              Nima uchun bizni tanlash kerak?
            </motion.h2>
            <p className="max-w-3xl mx-auto text-xl font-light text-gray-600 dark:text-gray-400">
              Zamonaviy texnologiyalar va professional yondashuv bilan eng
              yaxshi xizmat
            </p>
          </motion.div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => <motion.div key={index} initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: index * 0.1
          }} whileHover={{
            y: -20,
            scale: 1.05,
            rotate: [0, -1, 1, 0]
          }} className="relative group">
                <motion.div animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0]
            }} transition={{
              duration: 4,
              repeat: Infinity,
              delay: index * 0.3
            }} className="absolute inset-0 transition-opacity duration-300 bg-gray-900 opacity-0 dark:bg-gray-100 group-hover:opacity-10 rounded-3xl blur-2xl" />
                <div className="relative h-full p-10 bg-white border-2 border-gray-200 shadow-xl dark:bg-gray-900 backdrop-blur-xl rounded-3xl dark:border-gray-800">
                  <motion.div whileHover={{
                rotate: 30,
                scale: 1.2
              }} transition={{
                duration: 0.6
              }} className="flex items-center justify-center w-20 h-20 mb-8 bg-black shadow-lg dark:bg-white rounded-2xl">
                    <feature.icon className="w-10 h-10 text-white dark:text-black" />
                  </motion.div>
                  <h3 className="mb-6 text-2xl font-bold text-black dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="font-light leading-relaxed text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              </motion.div>)}
          </div>
        </div>
      </section>
      {/* Benefits Section */}
      <section className="relative px-4 py-32 overflow-hidden bg-black dark:bg-white">
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => <motion.div key={i} animate={{
          y: [0, -50, 0],
          opacity: [0.1, 0.3, 0.1]
        }} transition={{
          duration: 4 + i * 0.1,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: i * 0.1
        }} className="absolute w-1 h-1 bg-white rounded-full dark:bg-black" style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`
        }} />)}
        </div>
        <div className="container relative z-10 mx-auto">
          <div className="grid items-center grid-cols-1 gap-20 lg:grid-cols-2">
            <motion.div initial={{
            opacity: 0,
            x: -30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }}>
              <motion.h2 whileInView={{
              scale: [0.9, 1]
            }} viewport={{
              once: true
            }} className="mb-10 text-6xl font-black text-white md:text-7xl dark:text-black">
                Professional Career Platform
              </motion.h2>
              <p className="mb-12 text-xl font-light leading-relaxed text-gray-400 dark:text-gray-600">
                Karyerangizni professional darajada rivojlantiring. Bizning
                platformamiz sizga eng yaxshi imkoniyatlarni taqdim etadi.
              </p>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {benefits.map((benefit, index) => <motion.div key={index} initial={{
                opacity: 0,
                x: -20
              }} whileInView={{
                opacity: 1,
                x: 0
              }} viewport={{
                once: true
              }} transition={{
                delay: index * 0.1
              }} whileHover={{
                x: 10,
                scale: 1.05
              }} className="flex items-center gap-4 group">
                    <motion.div animate={{
                  scale: [1, 1.2, 1]
                }} transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.1
                }}>
                      <CheckCircleIcon className="flex-shrink-0 text-gray-400 transition-colors w-7 h-7 dark:text-gray-600 group-hover:text-white dark:group-hover:text-black" />
                    </motion.div>
                    <span className="text-lg font-medium text-white dark:text-black">
                      {benefit}
                    </span>
                  </motion.div>)}
              </div>
            </motion.div>
            <motion.div initial={{
            opacity: 0,
            x: 30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} className="relative">
              <motion.div animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1]
            }} transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear'
            }} className="absolute w-40 h-40 bg-gray-800 rounded-full -top-10 -right-10 dark:bg-gray-200 blur-3xl opacity-30" />
              <motion.div animate={{
              rotate: [360, 0],
              scale: [1.1, 1, 1.1]
            }} transition={{
              duration: 15,
              repeat: Infinity,
              ease: 'linear'
            }} className="absolute w-40 h-40 bg-gray-700 rounded-full -bottom-10 -left-10 dark:bg-gray-300 blur-3xl opacity-30" />
              <motion.div whileHover={{
              scale: 1.05,
              rotate: [0, -2, 2, 0]
            }} className="relative p-16 border-2 shadow-2xl bg-white/5 dark:bg-black/5 backdrop-blur-xl rounded-3xl border-white/10 dark:border-black/10">
                <div className="relative space-y-8">
                  <motion.div animate={{
                  scale: [1, 1.1, 1]
                }} transition={{
                  duration: 2,
                  repeat: Infinity
                }} className="font-black text-white text-8xl dark:text-black">
                    98%
                  </motion.div>
                  <div className="text-3xl font-bold text-gray-300 dark:text-gray-700">
                    Success Rate
                  </div>
                  <p className="text-lg font-light leading-relaxed text-gray-400 dark:text-gray-600">
                    Foydalanuvchilarimizning 98% i bizning platformamiz orqali
                    ish topishga muvaffaq bo'lishgan
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="relative px-4 py-32 overflow-hidden bg-white dark:bg-black">
        <div className="container mx-auto">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="mb-20 text-center">
            <motion.div initial={{
            scale: 0.5,
            opacity: 0
          }} whileInView={{
            scale: 1,
            opacity: 1
          }} viewport={{
            once: true
          }} transition={{
            type: 'spring',
            stiffness: 100
          }} className="inline-block mb-6">
              <div className="flex items-center justify-center w-16 h-16 mx-auto bg-black rounded-full dark:bg-white">
                <UsersIcon className="w-8 h-8 text-white dark:text-black" />
              </div>
            </motion.div>
            <motion.h2 whileInView={{
            scale: [0.9, 1]
          }} viewport={{
            once: true
          }} className="mb-6 text-5xl font-black text-black md:text-6xl dark:text-white">
              Foydalanuvchilar fikrlari
            </motion.h2>
            <p className="max-w-3xl mx-auto text-xl font-light text-gray-600 dark:text-gray-400">
              Muvaffaqiyatli ish topgan foydalanuvchilarimiz tajribasi bilan
              tanishing
            </p>
          </motion.div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {testimonials.map((testimonial, index) => <motion.div key={index} initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: index * 0.2
          }} whileHover={{
            y: -15,
            scale: 1.03
          }} className="relative">
                <div className="h-full p-8 border border-gray-200 shadow-xl bg-gray-50 dark:bg-gray-900 rounded-3xl dark:border-gray-800">
                  <div className="flex items-center gap-4 mb-6">
                    <motion.img whileHover={{
                  scale: 1.1,
                  rotate: 10
                }} src={testimonial.image} alt={testimonial.name} className="object-cover w-16 h-16 border-2 border-gray-200 rounded-full dark:border-gray-700" />
                    <div>
                      <h3 className="text-xl font-bold text-black dark:text-white">
                        {testimonial.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {testimonial.position}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => <StarIcon key={i} className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-500' : 'text-gray-300 dark:text-gray-700'}`} fill={i < testimonial.rating ? 'currentColor' : 'none'} />)}
                  </div>
                  <p className="italic text-gray-700 dark:text-gray-300">
                    "{testimonial.quote}"
                  </p>
                </div>
                
              </motion.div>)}
          </div>
             {/* Tugma */}
      <div className="flex justify-center mt-6">
        <button
          onClick={() => setIsOpen(true)}
          className="px-6 py-3 font-semibold text-white bg-black rounded-xl"
        >
          Fikr qoldirish
        </button>
      </div>

        </div>
      </section>
{/* Modal */}
{isOpen && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
    <div className="w-full max-w-md p-6 bg-white shadow-2xl dark:bg-gray-900 rounded-xl">

      <h2 className="mb-4 text-2xl font-bold text-center text-black dark:text-white">Fikr qoldirish</h2>

      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          console.log("Yangi fikr:", form);
          alert("✅ Fikringiz adminga yuborildi!");
          setIsOpen(false);
        }}
      >
        {/* Ism */}
        <input
          type="text"
          placeholder="Ismingiz"
          name="name"
          className="w-full p-3 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        {/* Lavozim */}
        <input
          type="text"
          placeholder="Lavozim"
          name="position"
          className="w-full p-3 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
          onChange={(e) => setForm({ ...form, position: e.target.value })}
          required
        />

        {/* Kompaniya */}
        <input
          type="text"
          placeholder="Kompaniya"
          name="company"
          className="w-full p-3 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
          onChange={(e) => setForm({ ...form, company: e.target.value })}
        />

        {/* Reyting ⭐ */}
        <div className="flex gap-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              onClick={() => setForm({ ...form, rating: i + 1 })}
              className={`w-7 h-7 cursor-pointer ${
                i < form.rating ? "text-yellow-500 fill-yellow-500" : "text-gray-400"
              }`}
            />
          ))}
        </div>

        {/* Fikr */}
        <textarea
          placeholder="Fikringizni yozing..."
          className="w-full p-3 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
          rows="3"
          onChange={(e) => setForm({ ...form, quote: e.target.value })}
          required
        ></textarea>

        {/* Tugmalar */}
        <div className="flex justify-between pt-2">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="px-4 py-2 text-black bg-gray-300 rounded-lg dark:bg-gray-700 dark:text-white"
          >
            Yopish
          </button>

          <button
            type="submit"
            className="px-4 py-2 text-white bg-black rounded-lg dark:bg-white dark:text-black"
          >
            Yuborish
          </button>
        </div>

      </form>

    </div>
  </div>
)}


      {/* Partners Section */}
<section className="px-4 py-24 bg-gray-50 dark:bg-gray-950">
  <div className="container mx-auto">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-16 text-center"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 100 }}
        className="inline-block mb-6"
      >
        <div className="flex items-center justify-center w-16 h-16 mx-auto bg-black rounded-full dark:bg-white">
          <BuildingIcon className="w-8 h-8 text-white dark:text-black" />
        </div>
      </motion.div>
      <motion.h2
        whileInView={{ scale: [0.9, 1] }}
        viewport={{ once: true }}
        className="mb-6 text-4xl font-black text-black md:text-5xl dark:text-white"
      >
        Hamkor kompaniyalar
      </motion.h2>
      <p className="max-w-3xl mx-auto text-xl font-light text-gray-600 dark:text-gray-400">
        O'zbekistonning eng yirik va ishonchli kompaniyalari biz bilan hamkorlik qiladi
      </p>
    </motion.div>

    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="flex flex-wrap items-center justify-center gap-12"
    >
      {partners.map((partner, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.1 }}
          className="relative group"
        >
          <div className="relative flex flex-col items-center justify-center h-24 p-4 bg-white border border-gray-200 shadow-lg dark:bg-gray-800 rounded-xl dark:border-gray-700 w-44">
            <img
              src={partner.logo}
              alt={partner.name}
              className="max-w-full transition-all duration-300 max-h-16 grayscale hover:grayscale-0"
            />
            {/* Kompaniya nomi */}
            <span className="mt-2 text-sm font-medium text-center text-gray-800 dark:text-gray-200">
              {partner.name}
            </span>
          </div>
        </motion.div>
      ))}
    </motion.div>
  </div>
</section>

      {/* Blog Section */}
      <section className="px-4 py-32 bg-white dark:bg-black">
        <div className="container mx-auto">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="mb-20 text-center">
            <motion.div initial={{
            scale: 0.5,
            opacity: 0
          }} whileInView={{
            scale: 1,
            opacity: 1
          }} viewport={{
            once: true
          }} transition={{
            type: 'spring',
            stiffness: 100
          }} className="inline-block mb-6">
              <div className="flex items-center justify-center w-16 h-16 mx-auto bg-black rounded-full dark:bg-white">
                <NewspaperIcon className="w-8 h-8 text-white dark:text-black" />
              </div>
            </motion.div>
            <motion.h2 whileInView={{
            scale: [0.9, 1]
          }} viewport={{
            once: true
          }} className="mb-6 text-5xl font-black text-black md:text-6xl dark:text-white">
              Foydali maqolalar
            </motion.h2>
            <p className="max-w-3xl mx-auto text-xl font-light text-gray-600 dark:text-gray-400">
              Karyerangizni rivojlantirish uchun eng so'nggi maslahatlar va
              trendlar
            </p>
          </motion.div>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {blogs.map((blog, index) => <motion.div key={index} initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: index * 0.2
          }} whileHover={{
            y: -15,
            scale: 1.02
          }} className="relative group">
                <div className="h-full overflow-hidden border border-gray-200 shadow-xl bg-gray-50 dark:bg-gray-900 rounded-3xl dark:border-gray-800">
                  <div className="relative overflow-hidden h-60">
                    <motion.img whileHover={{
                  scale: 1.1
                }} transition={{
                  duration: 0.6
                }} src={blog.image} alt={blog.title} className="object-cover w-full h-full" />
                    <div className="absolute px-3 py-1 text-sm font-medium text-white bg-black rounded-full top-4 left-4 dark:bg-white dark:text-black">
                      {blog.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="mb-3 text-sm text-gray-500 dark:text-gray-400">
                      {blog.date}
                    </div>
                    <h3 className="mb-4 text-xl font-bold text-black dark:text-white">
                      {blog.title}
                    </h3>
                    <p className="mb-6 text-gray-600 dark:text-gray-400">
                      {blog.excerpt}
                    </p>
                    <motion.button whileHover={{
                  x: 5
                }} className="flex items-center gap-2 font-medium text-black dark:text-white">
                      To'liq o'qish
                      <ChevronRightIcon className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>)}
          </div>
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="mt-16 text-center">
            <motion.button whileHover={{
            scale: 1.05,
            y: -5
          }} whileTap={{
            scale: 0.95
          }} className="inline-flex items-center gap-2 px-8 py-3 font-medium text-black bg-gray-100 border border-gray-300 dark:bg-gray-800 dark:text-white rounded-xl dark:border-gray-700">
              Barcha maqolalarni ko'rish
              <ChevronRightIcon className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className="relative px-4 py-32 overflow-hidden bg-gray-50 dark:bg-gray-950">
        <div className="absolute inset-0 opacity-30">
          <motion.div animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0]
        }} transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut'
        }} className="absolute rounded-full top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-gray-400/20 to-gray-500/20 dark:from-gray-700/20 dark:to-gray-600/20 blur-3xl" />
        </div>
        <div className="container relative z-10 mx-auto">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="mb-20 text-center">
            <motion.div initial={{
            scale: 0.5,
            opacity: 0
          }} whileInView={{
            scale: 1,
            opacity: 1
          }} viewport={{
            once: true
          }} transition={{
            type: 'spring',
            stiffness: 100
          }} className="inline-block mb-6">
              <div className="flex items-center justify-center w-16 h-16 mx-auto bg-black rounded-full dark:bg-white">
                <GlobeIcon className="w-8 h-8 text-white dark:text-black" />
              </div>
            </motion.div>
            <motion.h2 whileInView={{
            scale: [0.9, 1]
          }} viewport={{
            once: true
          }} className="mb-6 text-5xl font-black text-black md:text-6xl dark:text-white">
              Ko'p so'raladigan savollar
            </motion.h2>
            <p className="max-w-3xl mx-auto text-xl font-light text-gray-600 dark:text-gray-400">
              Platformadan foydalanish bo'yicha eng ko'p beriladigan savollarga
              javoblar
            </p>
          </motion.div>
          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => <motion.div key={index} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: index * 0.1
          }} className="mb-6">
                <motion.div onClick={() => toggleFaq(index)} className={`flex justify-between items-center p-6 rounded-2xl cursor-pointer ${openFaq === index ? 'bg-black dark:bg-white text-white dark:text-black' : 'bg-white dark:bg-gray-900 text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800'} transition-colors duration-300 shadow-lg border border-gray-200 dark:border-gray-800`}>
                  <h3 className="text-lg font-bold md:text-xl">
                    {faq.question}
                  </h3>
                  <motion.div animate={{
                rotate: openFaq === index ? 45 : 0
              }} transition={{
                duration: 0.3
              }} className="flex-shrink-0">
                    {openFaq === index ? (
                      <span className="text-2xl">▼</span>   // ochilganda pastga qaraydi
                    ) : (
                      <span className="text-2xl">▶</span>   // yopiq bo'lganda o‘ngga qaraydi
                    )}
                  </motion.div>
                </motion.div>
                <motion.div initial={{
              height: 0,
              opacity: 0
            }} animate={{
              height: openFaq === index ? 'auto' : 0,
              opacity: openFaq === index ? 1 : 0
            }} transition={{
              duration: 0.3
            }} className="overflow-hidden">
                  <div className="p-6 border-b border-gray-200 bg-gray-50 dark:bg-gray-800 rounded-b-2xl border-x dark:border-gray-700">
                    <p className="text-gray-700 dark:text-gray-300">
                      {faq.answer}
                    </p>
                  </div>
                </motion.div>
              </motion.div>)}
          </div>
        </div>
      </section>
      {/* Awards Section */}
      <section className="px-4 py-24 bg-white dark:bg-black">
        <div className="container mx-auto">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="mb-16 text-center">
            <motion.div initial={{
            scale: 0.5,
            opacity: 0
          }} whileInView={{
            scale: 1,
            opacity: 1
          }} viewport={{
            once: true
          }} transition={{
            type: 'spring',
            stiffness: 100
          }} className="inline-block mb-6">
              <div className="flex items-center justify-center w-16 h-16 mx-auto bg-black rounded-full dark:bg-white">
                <TrophyIcon className="w-8 h-8 text-white dark:text-black" />
              </div>
            </motion.div>
            <motion.h2 whileInView={{
            scale: [0.9, 1]
          }} viewport={{
            once: true
          }} className="mb-6 text-4xl font-black text-black md:text-5xl dark:text-white">
              Mukofotlar va yutuqlar
            </motion.h2>
            <p className="max-w-3xl mx-auto text-xl font-light text-gray-600 dark:text-gray-400">
              O'zbekistondagi eng yaxshi raqamli platformalar qatorida e'tirof
              etilganmiz
            </p>
          </motion.div>
          <div className="flex flex-wrap items-center justify-center gap-8">
            <motion.div initial={{
            opacity: 0,
            scale: 0.8
          }} whileInView={{
            opacity: 1,
            scale: 1
          }} viewport={{
            once: true
          }} whileHover={{
            scale: 1.05,
            y: -10
          }} className="p-8 text-center border border-gray-200 shadow-xl bg-gray-50 dark:bg-gray-900 rounded-2xl dark:border-gray-800 w-72">
              <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 bg-black rounded-full dark:bg-white">
                <span className="text-3xl font-bold text-white dark:text-black">
                  1
                </span>
              </div>
              <h3 className="mb-2 text-xl font-bold text-black dark:text-white">
                #1 Job Platform
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Digital Business Awards 2023
              </p>
            </motion.div>
            <motion.div initial={{
            opacity: 0,
            scale: 0.8
          }} whileInView={{
            opacity: 1,
            scale: 1
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.1
          }} whileHover={{
            scale: 1.05,
            y: -10
          }} className="p-8 text-center border border-gray-200 shadow-xl bg-gray-50 dark:bg-gray-900 rounded-2xl dark:border-gray-800 w-72">
              <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 bg-black rounded-full dark:bg-white">
                <StarIcon className="w-10 h-10 text-white dark:text-black" fill="currentColor" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-black dark:text-white">
                Best User Experience
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                UX Design Awards 2023
              </p>
            </motion.div>
            <motion.div initial={{
            opacity: 0,
            scale: 0.8
          }} whileInView={{
            opacity: 1,
            scale: 1
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.2
          }} whileHover={{
            scale: 1.05,
            y: -10
          }} className="p-8 text-center border border-gray-200 shadow-xl bg-gray-50 dark:bg-gray-900 rounded-2xl dark:border-gray-800 w-72">
              <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 bg-black rounded-full dark:bg-white">
                <TrophyIcon className="w-10 h-10 text-white dark:text-black" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-black dark:text-white">
                Startup of the Year
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Tech Innovations 2022
              </p>
            </motion.div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="px-4 py-32 bg-gray-50 dark:bg-gray-950">
        <div className="container mx-auto">
          <motion.div initial={{
          opacity: 0,
          scale: 0.9
        }} whileInView={{
          opacity: 1,
          scale: 1
        }} viewport={{
          once: true
        }} whileHover={{
          scale: 1.02
        }} className="relative overflow-hidden bg-black dark:bg-white rounded-[4rem] p-20 text-center shadow-2xl">
            <div className="absolute inset-0">
              {[...Array(50)].map((_, i) => <motion.div key={i} animate={{
              y: [0, -100, 0],
              opacity: [0, 0.5, 0]
            }} transition={{
              duration: 3 + i * 0.1,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.05
            }} className="absolute w-1 h-1 bg-white rounded-full dark:bg-black" style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }} />)}
            </div>
            <div className="relative z-10">
              <motion.div initial={{
              scale: 0,
              rotate: -180
            }} whileInView={{
              scale: 1,
              rotate: 0
            }} viewport={{
              once: true
            }} transition={{
              type: 'spring',
              stiffness: 200,
              delay: 0.2
            }} className="inline-block mb-8">
                <motion.div animate={{
                rotate: 360
              }} transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear'
              }} className="flex items-center justify-center w-24 h-24 mx-auto rounded-full bg-white/10 dark:bg-black/10">
                  <BriefcaseIcon className="w-12 h-12 text-white dark:text-black" />
                </motion.div>
              </motion.div>
              <motion.h2 whileInView={{
              scale: [0.9, 1]
            }} viewport={{
              once: true
            }} className="mb-8 text-6xl font-black text-white md:text-7xl dark:text-black">
                Bugun karyerangizni boshlang!
              </motion.h2>
              <p className="max-w-3xl mx-auto mb-12 text-2xl font-light text-gray-300 dark:text-gray-700">
                Minglab ish o'rinlari va professional kompaniyalar sizni
                kutmoqda
              </p>
              <motion.button whileHover={{
              scale: 1.1,
              y: -10,
              boxShadow: '0 30px 60px rgba(0, 0, 0, 0.3)'
            }} whileTap={{
              scale: 0.95
            }} animate={{
              y: [0, -10, 0]
            }} transition={{
              y: {
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
              }
            }} onClick={() => navigate('/auth')} className="inline-flex items-center gap-4 px-16 py-6 text-xl font-bold text-black transition-all bg-white shadow-2xl dark:bg-black dark:text-white rounded-2xl">
                Ro'yxatdan o'tish
                <motion.div animate={{
                x: [0, 10, 0]
              }} transition={{
                duration: 1,
                repeat: Infinity
              }}>
                  <ArrowRightIcon className="w-6 h-6" />
                </motion.div>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>;
}