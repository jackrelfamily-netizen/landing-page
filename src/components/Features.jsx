import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Camera, Search, DollarSign, Cpu, CloudLightning, Lock,
  Layers, BarChart3, Puzzle
} from 'lucide-react';

const features = [
  {
    icon: Camera,
    title: 'Visual Card ID',
    description: 'Upload any card photo and get instant identification with set, year, variation, and parallel details.',
    color: 'from-sky-400 to-sky-600',
    bg: 'bg-sky-50',
  },
  {
    icon: Search,
    title: 'Smart Search',
    description: 'Search by player name, set, year, or any combination. Fuzzy matching handles misspellings.',
    color: 'from-emerald-400 to-emerald-600',
    bg: 'bg-emerald-50',
  },
  {
    icon: DollarSign,
    title: 'Real-Time Pricing',
    description: 'Market prices from recent eBay sales, COMC, and dealer networks updated continuously.',
    color: 'from-amber-400 to-amber-600',
    bg: 'bg-amber-50',
  },
  {
    icon: Cpu,
    title: 'AI + MCP Ready',
    description: 'Native MCP integration for Claude, ChatGPT, and AI assistants. Build apps conversationally.',
    color: 'from-violet-400 to-violet-600',
    bg: 'bg-violet-50',
  },
  {
    icon: CloudLightning,
    title: 'Lightning Fast',
    description: 'Sub-200ms response times with global CDN. 99.9% uptime SLA for production apps.',
    color: 'from-sky-400 to-cyan-600',
    bg: 'bg-cyan-50',
  },
  {
    icon: Lock,
    title: 'Enterprise Secure',
    description: 'SOC 2 compliant, encrypted at rest and transit. Rate limiting and key rotation built in.',
    color: 'from-rose-400 to-rose-600',
    bg: 'bg-rose-50',
  },
  {
    icon: Layers,
    title: '7M+ Card Database',
    description: 'The largest indexed card database spanning 100+ years of sports and TCG history.',
    color: 'from-teal-400 to-teal-600',
    bg: 'bg-teal-50',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Track API usage, popular queries, and performance metrics in your developer portal.',
    color: 'from-indigo-400 to-indigo-600',
    bg: 'bg-indigo-50',
  },
  {
    icon: Puzzle,
    title: 'Easy Integration',
    description: 'REST API with SDKs for Python, JavaScript, and cURL. Get started in under 5 minutes.',
    color: 'from-orange-400 to-orange-600',
    bg: 'bg-orange-50',
  },
];

function FeatureCard({ feature, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="group relative glass-card rounded-2xl p-6 lg:p-8 transition-all duration-500 hover:bg-white/90 hover:shadow-xl hover:shadow-navy-900/5 hover:-translate-y-1 card-shine cursor-default"
    >
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
        <feature.icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-lg font-bold text-navy-900 mb-2">{feature.title}</h3>
      <p className="text-sm text-navy-500 leading-relaxed">{feature.description}</p>
    </motion.div>
  );
}

export default function Features() {
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true, margin: '-50px' });

  return (
    <section id="features" className="relative py-24 lg:py-32 bg-mesh">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headingRef} className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-50 border border-sky-100 text-sm font-medium text-sky-600 mb-6"
          >
            <Cpu className="w-4 h-4" />
            Platform Features
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight text-balance"
          >
            Everything You Need to{' '}
            <span className="gradient-text">Build Card Apps</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-navy-500"
          >
            One API. Complete card intelligence. From identification to pricing,
            everything is built in.
          </motion.p>
        </div>

        {/* Feature Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
