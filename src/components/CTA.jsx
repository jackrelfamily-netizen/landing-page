import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Key, BookOpen, MessageSquare } from 'lucide-react';

const actions = [
  {
    icon: Key,
    title: 'Get Free API Key',
    description: 'Start building today with 750 free calls/month',
    cta: 'Get Started',
    gradient: 'from-sky-500 to-sky-600',
    primary: true,
  },
  {
    icon: BookOpen,
    title: 'Explore Documentation',
    description: 'Check out our API docs and integration guides',
    cta: 'View Docs',
    gradient: 'from-emerald-500 to-emerald-600',
    primary: false,
  },
  {
    icon: MessageSquare,
    title: 'Contact Sales',
    description: 'For enterprise plans and custom solutions',
    cta: 'Contact Us',
    gradient: 'from-violet-500 to-violet-600',
    primary: false,
  },
];

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section id="cta" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 bg-dots opacity-20" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight text-balance">
            Ready to{' '}
            <span className="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
              Start Building?
            </span>
          </h2>
          <p className="mt-4 text-lg text-navy-300 max-w-2xl mx-auto">
            Join thousands of developers building the next generation of trading card applications.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {actions.map(({ icon: Icon, title, description, cta, gradient, primary }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group glass rounded-2xl p-8 text-center hover:bg-white/12 transition-all duration-300 hover:-translate-y-1 card-shine"
            >
              <div className={`w-14 h-14 mx-auto rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
              <p className="text-sm text-navy-300 mb-6">{description}</p>
              <a
                href="#"
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                  primary
                    ? 'bg-gradient-to-r from-sky-500 to-sky-600 text-white shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40'
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
                }`}
              >
                {cta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-10 text-navy-400"
        >
          Questions? Email us at{' '}
          <a href="mailto:hello@cardsight.ai" className="text-sky-400 hover:text-sky-300 font-medium transition-colors">
            hello@cardsight.ai
          </a>
        </motion.p>
      </div>
    </section>
  );
}
