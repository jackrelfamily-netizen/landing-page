import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles, Shield, Zap, Database } from 'lucide-react';

const stats = [
  { value: '7M+', label: 'Cards Indexed' },
  { value: '99.5%', label: 'Accuracy' },
  { value: '<200ms', label: 'Response Time' },
  { value: '750', label: 'Free Calls/Mo' },
];

const floatingCards = [
  { top: '15%', right: '8%', rotate: 12, delay: 0, icon: Shield, color: 'from-emerald-400 to-emerald-600' },
  { top: '55%', right: '3%', rotate: -8, delay: 0.5, icon: Database, color: 'from-sky-400 to-sky-600' },
  { top: '35%', right: '15%', rotate: 5, delay: 1, icon: Sparkles, color: 'from-amber-400 to-amber-600' },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-dots opacity-30" />
      <div className="absolute top-0 right-0 w-1/2 h-full">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-1/4 right-1/3 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Floating glass cards - desktop only */}
      <div className="hidden xl:block">
        {floatingCards.map(({ top, right, rotate, delay, icon: Icon, color }, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 + delay }}
            className="absolute animate-float"
            style={{ top, right, animationDelay: `${delay}s` }}
          >
            <div
              className="glass rounded-2xl p-5 shadow-2xl"
              style={{ transform: `rotate(${rotate}deg)` }}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-3`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div className="w-24 h-2 rounded-full bg-white/20 mb-2" />
              <div className="w-16 h-2 rounded-full bg-white/10" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-sky-300 mb-8"
          >
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Card Recognition API</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight text-balance"
          >
            Identify Any Card.{' '}
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
              Instantly.
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-navy-300 leading-relaxed max-w-2xl"
          >
            The most comprehensive trading card recognition API. 7M+ cards across
            baseball, football, basketball, hockey, Pokemon, and more. One API call.
            Enterprise-grade accuracy.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#cta"
              className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold text-white bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 shadow-xl shadow-sky-500/25 hover:shadow-sky-500/40 transition-all duration-300 hover:-translate-y-0.5"
            >
              Get Free API Key
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#how-it-works"
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold text-white/90 glass hover:bg-white/15 transition-all duration-300"
            >
              <Play className="w-5 h-5" />
              See How It Works
            </a>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8"
          >
            {stats.map(({ value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
                className="text-center sm:text-left"
              >
                <div className="text-2xl sm:text-3xl font-bold text-white">{value}</div>
                <div className="text-sm text-navy-400 mt-1">{label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#f8fafc] to-transparent" />
    </section>
  );
}
