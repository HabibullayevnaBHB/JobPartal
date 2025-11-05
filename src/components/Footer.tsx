import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BriefcaseIcon, MailIcon, PhoneIcon, MapPinIcon, ArrowRightIcon, FacebookIcon, TwitterIcon, InstagramIcon, GlobeIcon, CheckIcon, SendIcon, HeartIcon } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { FaTelegramPlane } from 'react-icons/fa'
export default function Footer() {
  const {
    t
  } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };
  const links = {
    company: [{
      name: t('home'),
      href: '/'
    }, {
      name: t('about'),
      href: '/about'
    }, {
      name: 'Blog',
      href: '/blog'
    }, {
      name: 'Careers',
      href: '/careers'
    }, {
      name: 'Privacy Policy',
      href: '/privacy'
    }, {
      name: 'Terms of Service',
      href: '/terms'
    }],
    jobSeekers: [{
      name: 'Ish qidirish',
      href: '/jobs'
    }, {
      name: 'Profil',
      href: '/profile'
    }, {
      name: 'Dashboard',
      href: '/dashboard'
    }, {
      name: 'Xabarlar',
      href: '/messages'
    }, {
      name: 'CV yaratish',
      href: '/cv-builder'
    }, {
      name: 'Karyera maslahatlari',
      href: '/career-advice'
    }],
    employers: [{
      name: "Ish e'lonlari",
      href: '/post-job'
    }, {
      name: 'Talantlar qidirish',
      href: '/search-talents'
    }, {
      name: 'Kompaniya profili',
      href: '/company-profile'
    }, {
      name: 'HR xizmatlari',
      href: '/hr-services'
    }],
    social: [{
      name: 'Facebook',
      icon: FacebookIcon,
      href: '#'
    }, {
      name: 'Twitter',
      icon: TwitterIcon,
      href: '#'
    }, {
      name: 'Instagram',
      icon: InstagramIcon,
      href: '#'
    }, {
    name: 'Telegram',
    icon: FaTelegramPlane,
    href: '#' 
  }]
  };
  return <footer className="relative pt-24 pb-12 overflow-hidden text-gray-300 bg-black dark:bg-white dark:text-gray-700">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <motion.div animate={{
        scale: [1, 1.2, 1],
        rotate: [0, 180, 0],
        opacity: [0.03, 0.05, 0.03]
      }} transition={{
        duration: 20,
        repeat: Infinity,
        ease: 'linear'
      }} className="absolute -top-40 -right-40 w-[40rem] h-[40rem] rounded-full border-[100px] border-white/5 dark:border-black/5" />
        <motion.div animate={{
        scale: [1.2, 1, 1.2],
        rotate: [180, 0, 180],
        opacity: [0.03, 0.05, 0.03]
      }} transition={{
        duration: 15,
        repeat: Infinity,
        ease: 'linear'
      }} className="absolute -bottom-60 -left-60 w-[50rem] h-[50rem] rounded-full border-[100px] border-white/5 dark:border-black/5" />
      </div>
      <div className="container relative z-10 px-4 mx-auto">
        {/* Newsletter Section */}
        <div className="relative p-10 mb-20 overflow-hidden border bg-white/5 dark:bg-black/5 backdrop-blur-sm rounded-3xl border-white/10 dark:border-black/10">
          <div className="flex flex-col items-center justify-between gap-10 md:flex-row">
            <div className="md:w-1/2">
              <motion.h3 initial={{
              opacity: 0,
              x: -20
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} className="mb-4 text-3xl font-black text-white md:text-4xl dark:text-black">
                Yangiliklarga obuna bo'ling
              </motion.h3>
              <motion.p initial={{
              opacity: 0,
              x: -20
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} transition={{
              delay: 0.1
            }} className="text-lg text-gray-400 dark:text-gray-600">
                Yangi ish o'rinlari va karyera bo'yicha maslahatlardan xabardor
                bo'lib turing
              </motion.p>
            </div>
            <div className="w-full md:w-1/2">
              {subscribed ? <motion.div initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} className="p-6 text-center bg-white/10 dark:bg-black/10 rounded-2xl">
                  <div className="inline-flex items-center justify-center w-12 h-12 mb-4 bg-green-500 rounded-full">
                    <CheckIcon className="w-6 h-6 text-white" />
                  </div>
                  <p className="font-medium text-white dark:text-black">
                    Rahmat! Siz muvaffaqiyatli obuna bo'ldingiz.
                  </p>
                </motion.div> : <form onSubmit={handleSubscribe} className="relative">
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email manzilingizni kiriting" className="w-full px-6 py-4 text-white placeholder-gray-400 border bg-white/10 dark:bg-black/10 border-white/20 dark:border-black/20 rounded-xl pr-14 dark:text-black dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-white/30 dark:focus:ring-black/30" required />
                  <motion.button whileHover={{
                scale: 1.05
              }} whileTap={{
                scale: 0.95
              }} type="submit" className="absolute flex items-center justify-center w-10 h-10 text-black -translate-y-1/2 bg-white rounded-lg right-2 top-1/2 dark:bg-black dark:text-white">
                    <SendIcon className="w-5 h-5" />
                  </motion.button>
                </form>}
            </div>
          </div>
          {/* Animated particles */}
          {[...Array(10)].map((_, i) => <motion.div key={i} animate={{
          y: [0, -100],
          x: [0, i % 2 === 0 ? 20 : -20],
          opacity: [0, 0.8, 0],
          scale: [0, 1, 0]
        }} transition={{
          duration: 5 + i * 0.2,
          repeat: Infinity,
          delay: i * 0.5
        }} className="absolute w-1 h-1 bg-white rounded-full dark:bg-black" style={{
          left: `${20 + i * 5}%`,
          bottom: '0'
        }} />)}
        </div>
        <div className="grid grid-cols-1 gap-10 mb-16 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center justify-center w-12 h-12 bg-white dark:bg-black rounded-xl">
                <BriefcaseIcon className="text-black w-7 h-7 dark:text-white" />
              </div>
              <span className="text-2xl font-black text-white dark:text-black">
                JobPortal
              </span>
            </div>
            <p className="mb-6 font-light leading-relaxed text-gray-400 dark:text-gray-600">
              O'zbekistondagi eng yaxshi ish o'rinlarini topish uchun platforma.
              Minglab kompaniyalar va ish izlovchilarni birlashtiradi.
            </p>
            <div className="flex items-center gap-3 mb-3">
              <GlobeIcon className="w-5 h-5 text-gray-500 dark:text-gray-500" />
              <span className="text-sm font-medium">O'zbekiston</span>
            </div>
            <div className="flex gap-4 mt-8">
              {links.social.map((social, index) => <motion.a key={index} href={social.href} whileHover={{
              scale: 1.2,
              y: -3
            }} className="flex items-center justify-center w-10 h-10 text-gray-400 transition-colors rounded-full bg-white/10 dark:bg-black/10 dark:text-gray-600 hover:text-white dark:hover:text-black">
                  <social.icon className="w-5 h-5" />
                </motion.a>)}
            </div>
          </div>
          {/* Links Columns */}
          <div className="md:col-span-2">
            <h3 className="mb-6 text-lg font-bold text-white dark:text-black">
              Kompaniya
            </h3>
            <ul className="space-y-4">
              {links.company.map((link, index) => <motion.li key={index} whileHover={{
              x: 5
            }}>
                  <a href={link.href} className="flex items-center gap-1 font-medium text-gray-400 transition dark:text-gray-600 hover:text-white dark:hover:text-black">
                    <span>{link.name}</span>
                  </a>
                </motion.li>)}
            </ul>
          </div>
          <div className="md:col-span-3">
            <h3 className="mb-6 text-lg font-bold text-white dark:text-black">
              Ish izlovchilar uchun
            </h3>
            <ul className="space-y-4">
              {links.jobSeekers.map((link, index) => <motion.li key={index} whileHover={{
              x: 5
            }}>
                  <a href={link.href} className="flex items-center gap-1 font-medium text-gray-400 transition dark:text-gray-600 hover:text-white dark:hover:text-black">
                    <span>{link.name}</span>
                  </a>
                </motion.li>)}
            </ul>
          </div>
          <div className="md:col-span-3">
            <h3 className="mb-6 text-lg font-bold text-white dark:text-black">
              Ish beruvchilar uchun
            </h3>
            <ul className="space-y-4">
              {links.employers.map((link, index) => <motion.li key={index} whileHover={{
              x: 5
            }}>
                  <a href={link.href} className="flex items-center gap-1 font-medium text-gray-400 transition dark:text-gray-600 hover:text-white dark:hover:text-black">
                    <span>{link.name}</span>
                  </a>
                </motion.li>)}
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6 pt-10 border-t md:flex-row border-white/10 dark:border-black/10">
  {/* Email */}
  <a 
    href="mailto:info@jobportal.uz" 
    target="_blank" 
    rel="noopener noreferrer"
    className="flex items-center gap-4"
  >
    <MailIcon className="w-5 h-5 text-gray-500 dark:text-gray-500" />
    <span className="text-sm font-medium">info@jobportal.uz</span>
  </a>

  {/* Phone */}
  <a 
    href="tel:+998901234567" 
    target="_blank" 
    rel="noopener noreferrer"
    className="flex items-center gap-4"
  >
    <PhoneIcon className="w-5 h-5 text-gray-500 dark:text-gray-500" />
    <span className="text-sm font-medium">+998 90 123 45 67</span>
  </a>

  {/* Location */}
  <a 
    href="https://maps.app.goo.gl/LYBr4tpPCmx5v6ms7" 
    target="_blank" 
    rel="noopener noreferrer"
    className="flex items-center gap-4"
  >
    <MapPinIcon className="w-5 h-5 text-gray-500 dark:text-gray-500" />
    <span className="text-sm font-medium">Termiz, O'zbekiston</span>
  </a>
</div>

        <div className="flex flex-col items-center justify-between pt-10 mt-10 border-t border-white/10 dark:border-black/10 md:flex-row">
          <p className="flex items-center text-sm font-medium text-gray-500 dark:text-gray-500">
            © 2024 JobPortal. Barcha huquqlar himoyalangan.
            <motion.span animate={{
            scale: [1, 1.2, 1]
          }} transition={{
            duration: 2,
            repeat: Infinity
          }} className="inline-flex ml-2">
              <HeartIcon className="w-4 h-4 text-gray-500 dark:text-gray-500" />
            </motion.span>
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="/privacy" className="font-medium text-gray-500 transition dark:text-gray-500 hover:text-white dark:hover:text-black">
              Privacy Policy
            </a>
            <a href="/terms" className="font-medium text-gray-500 transition dark:text-gray-500 hover:text-white dark:hover:text-black">
              Terms of Service
            </a>
            <a href="/sitemap" className="font-medium text-gray-500 transition dark:text-gray-500 hover:text-white dark:hover:text-black">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>;
}