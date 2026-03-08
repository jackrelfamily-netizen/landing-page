import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Circle, CheckCircle, Clock, Sparkles,
} from 'lucide-react';

const sports = [
  {
    name: 'Baseball',
    icon: '\u26BE',
    status: 'available',
    stats: { cards: '4M+', brands: '30+', years: '100+' },
    description: 'Complete baseball card coverage from vintage to modern. Every major brand, parallel, insert, and variation.',
    gradient: 'from-sky-500 to-blue-600',
    borderColor: 'border-sky-200',
    bgColor: 'bg-sky-50/50',
  },
  {
    name: 'Football',
    icon: '\uD83C\uDFC8',
    status: 'available',
    stats: { cards: '1M+', brands: '20+', years: '70+' },
    description: 'NFL football cards from all major manufacturers. Complete rookie card and parallel identification.',
    gradient: 'from-emerald-500 to-green-600',
    borderColor: 'border-emerald-200',
    bgColor: 'bg-emerald-50/50',
  },
  {
    name: 'Basketball',
    icon: '\uD83C\uDFC0',
    status: 'available',
    stats: { cards: '1M+', brands: '15+', years: '70+' },
    description: 'Full NBA basketball coverage including rookies, parallels, inserts, and autograph identification.',
    gradient: 'from-amber-500 to-orange-600',
    borderColor: 'border-amber-200',
    bgColor: 'bg-amber-50/50',
  },
  {
    name: 'Hockey',
    icon: '\uD83C\uDFD2',
    status: 'early-access',
    stats: { cards: '500K+', brands: '10+', years: '60+' },
    description: 'Full NHL hockey card coverage including Young Guns rookies, parallels, and memorabilia cards.',
    gradient: 'from-violet-500 to-purple-600',
    borderColor: 'border-violet-200',
    bgColor: 'bg-violet-50/50',
  },
  {
    name: 'Pokemon',
    icon: '\u26A1',
    status: 'coming-soon',
    stats: { cards: '15K+', sets: '100+', eras: '5' },
    description: 'Pokemon TCG with set identification, rarity symbol detection, and holo pattern recognition.',
    gradient: 'from-yellow-500 to-amber-600',
    borderColor: 'border-yellow-200',
    bgColor: 'bg-yellow-50/50',
  },
  {
    name: 'Soccer',
    icon: '\u26BD',
    status: 'coming-soon',
    stats: { cards: '200K+', leagues: '10+', years: '30+' },
    description: 'Soccer cards covering MLS and Premier League. Player identification and variant recognition.',
    gradient: 'from-green-500 to-teal-600',
    borderColor: 'border-green-200',
    bgColor: 'bg-green-50/50',
  },
  {
    name: 'Magic: The Gathering',
    icon: '\u2728',
    status: 'coming-soon',
    stats: { cards: '25K+', sets: '250+', formats: '5+' },
    description: 'MTG cards with set and edition identification, foil and showcase variant recognition.',
    gradient: 'from-indigo-500 to-blue-600',
    borderColor: 'border-indigo-200',
    bgColor: 'bg-indigo-50/50',
  },
  {
    name: 'Yu-Gi-Oh!',
    icon: '\u2B50',
    status: 'coming-soon',
    stats: { cards: '12K+', sets: '200+', rarities: '15+' },
    description: 'Yu-Gi-Oh! TCG with rarity detection, first edition recognition, and alternate art classification.',
    gradient: 'from-rose-500 to-pink-600',
    borderColor: 'border-rose-200',
    bgColor: 'bg-rose-50/50',
  },
  {
    name: 'One Piece',
    icon: '\uD83C\uDFF4\u200D\u2620\uFE0F',
    status: 'coming-soon',
    stats: { cards: '2K+', sets: '10+', languages: '3' },
    description: 'One Piece TCG cards with set identification, leader and character detection, and alternate art.',
    gradient: 'from-red-500 to-rose-600',
    borderColor: 'border-red-200',
    bgColor: 'bg-red-50/50',
  },
];

function StatusBadge({ status }) {
  const configs = {
    'available': {
      icon: CheckCircle,
      text: 'Available Now',
      bg: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    },
    'early-access': {
      icon: Sparkles,
      text: 'Early Access',
      bg: 'bg-amber-50 border-amber-200 text-amber-700',
    },
    'coming-soon': {
      icon: Clock,
      text: 'Coming Soon',
      bg: 'bg-navy-50 border-navy-200 text-navy-500',
    },
  };
  const config = configs[status];
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${config.bg}`}>
      <Icon className="w-3.5 h-3.5" />
      {config.text}
    </span>
  );
}

function SportCard({ sport, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className={`group relative glass-card rounded-2xl p-6 transition-all duration-500 hover:bg-white/90 hover:shadow-xl hover:shadow-navy-900/5 hover:-translate-y-1 card-shine ${sport.borderColor}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${sport.gradient} flex items-center justify-center text-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
          {sport.icon}
        </div>
        <StatusBadge status={sport.status} />
      </div>

      <h3 className="text-lg font-bold text-navy-900 mb-2">{sport.name}</h3>
      <p className="text-sm text-navy-500 leading-relaxed mb-4">{sport.description}</p>

      {/* Stats */}
      <div className="flex gap-4 pt-4 border-t border-navy-100">
        {Object.entries(sport.stats).map(([key, value]) => (
          <div key={key}>
            <div className="text-lg font-bold text-navy-800">{value}</div>
            <div className="text-xs text-navy-400 capitalize">{key}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function SportsGrid() {
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true, margin: '-50px' });

  return (
    <section id="sports" className="relative py-24 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sky-50/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headingRef} className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 text-sm font-medium text-emerald-600 mb-6"
          >
            <CheckCircle className="w-4 h-4" />
            Sports & TCGs Coverage
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight text-balance"
          >
            <span className="gradient-text">7M+</span> Cards Across{' '}
            Sports & TCGs
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-navy-500"
          >
            Baseball, Football, and Basketball are fully available. Hockey is in early access.
            Pokemon, Magic, Yu-Gi-Oh!, and more coming soon.
          </motion.p>
        </div>

        {/* Sports Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {sports.map((sport, i) => (
            <SportCard key={sport.name} sport={sport} index={i} />
          ))}
        </div>

        {/* Expansion Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 glass-card rounded-2xl p-8 text-center border border-sky-100"
        >
          <p className="text-sm font-semibold text-emerald-600 mb-2">
            Every Sport and TCG Added at No Extra Cost
          </p>
          <p className="text-xl font-bold text-navy-900 mb-2">
            Your API gets better and better — <span className="gradient-text">at no extra cost</span>
          </p>
          <p className="text-navy-500 max-w-2xl mx-auto">
            Every sport and TCG we add becomes instantly available to your app at no additional charge.
            One integration. Zero price increases. Unlimited growth potential.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
