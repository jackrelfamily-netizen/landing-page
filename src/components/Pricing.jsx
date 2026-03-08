import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  TrendingDown, Clock, DollarSign, Users, Check, ArrowRight, Sparkles, X
} from 'lucide-react';

const comparisonRows = [
  { feature: 'Visual Card Identification', time: '12-18 months', cost: '$500,000+', included: true },
  { feature: '7M+ Card Catalog Database', time: '6-12 months', cost: '$250,000+', included: true },
  { feature: 'Market Pricing Integration', time: '4-6 months', cost: '$150,000+', included: true },
  { feature: 'AI Integration (MCP/Plugins)', time: '3-4 months', cost: '$125,000+', included: true },
];

const savingsCards = [
  { icon: DollarSign, value: '$1,025,000+', label: 'Cost Saved', color: 'from-emerald-400 to-emerald-600' },
  { icon: Clock, value: '1+ Years', label: 'Time Saved', color: 'from-sky-400 to-sky-600' },
  { icon: Users, value: '5-10', label: 'Engineers Saved', color: 'from-violet-400 to-violet-600' },
];

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    description: 'Perfect for getting started and prototyping',
    features: [
      '750 API calls/month',
      'Card identification',
      'Basic search',
      'Community support',
      'Rate limit: 10 req/min',
    ],
    notIncluded: ['Pricing data', 'Bulk endpoints', 'Priority support'],
    cta: 'Start Free',
    popular: false,
    gradient: '',
  },
  {
    name: 'Pro',
    price: '$49',
    period: '/month',
    description: 'For developers building production apps',
    features: [
      '25,000 API calls/month',
      'Card identification + pricing',
      'Advanced search & filters',
      'Webhook notifications',
      'Priority email support',
      'Rate limit: 100 req/min',
    ],
    notIncluded: [],
    cta: 'Start Pro Trial',
    popular: true,
    gradient: 'from-sky-500 to-sky-600',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For teams needing scale and custom solutions',
    features: [
      'Unlimited API calls',
      'Full platform access',
      'Custom model training',
      'Dedicated account manager',
      'SLA guarantee (99.9%)',
      'On-premise deployment option',
    ],
    notIncluded: [],
    cta: 'Contact Sales',
    popular: false,
    gradient: '',
  },
];

export default function Pricing() {
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true, margin: '-50px' });

  return (
    <section id="pricing" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-50/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headingRef} className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-50 border border-rose-100 text-sm font-medium text-rose-600 mb-6"
          >
            <TrendingDown className="w-4 h-4" />
            Save $1M+ in Development Costs
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight text-balance"
          >
            What Used to Cost{' '}
            <span className="gradient-text-warm">Millions</span>{' '}
            Now Takes{' '}
            <span className="gradient-text">Minutes</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-navy-500"
          >
            Skip months of development and millions in costs. Get enterprise-grade
            trading card infrastructure starting at $0/month.
          </motion.p>
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-2xl overflow-hidden mb-12"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-navy-100">
                  <th className="text-left px-6 py-4 text-sm font-semibold text-navy-700">Feature</th>
                  <th className="text-center px-6 py-4 text-sm font-semibold text-navy-500">Previous Time</th>
                  <th className="text-center px-6 py-4 text-sm font-semibold text-navy-500">Previous Cost</th>
                  <th className="text-center px-6 py-4 text-sm font-bold text-sky-600">CardSight AI</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={i} className="border-b border-navy-50 last:border-0 hover:bg-sky-50/30 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-navy-800">{row.feature}</td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center gap-1.5 text-sm text-navy-400">
                        <Clock className="w-3.5 h-3.5" />
                        {row.time}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center gap-1.5 text-sm text-navy-400">
                        <DollarSign className="w-3.5 h-3.5" />
                        {row.cost}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600">
                        <Check className="w-4 h-4" />
                        Included
                      </span>
                    </td>
                  </tr>
                ))}
                <tr className="bg-sky-50/50">
                  <td className="px-6 py-4 text-sm font-bold text-navy-900">Total Investment</td>
                  <td className="px-6 py-4 text-center text-sm font-bold text-navy-700">1+ year</td>
                  <td className="px-6 py-4 text-center text-sm font-bold text-navy-700">$1,025,000+</td>
                  <td className="px-6 py-4 text-center text-sm font-bold text-emerald-600">
                    <Check className="w-4 h-4 inline mr-1" />
                    From $0/mo
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Savings Cards */}
        <div className="grid sm:grid-cols-3 gap-5 mb-20">
          {savingsCards.map(({ icon: Icon, value, label, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 shadow-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-extrabold text-navy-900">{value}</div>
              <div className="text-sm text-navy-500 mt-1">{label}</div>
            </motion.div>
          ))}
        </div>

        {/* Pricing Plans */}
        <div className="text-center mb-12">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-900">Simple, Transparent Pricing</h3>
          <p className="mt-2 text-navy-500">Start free. Scale as you grow.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                plan.popular
                  ? 'bg-gradient-to-br from-navy-900 to-navy-800 text-white shadow-2xl shadow-navy-900/30 ring-2 ring-sky-400/50 scale-[1.02]'
                  : 'glass-card hover:shadow-xl'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 text-xs font-bold text-white shadow-lg">
                    <Sparkles className="w-3.5 h-3.5" />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h4 className={`text-lg font-bold ${plan.popular ? 'text-white' : 'text-navy-900'}`}>{plan.name}</h4>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className={`text-4xl font-extrabold ${plan.popular ? 'text-white' : 'text-navy-900'}`}>
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className={`text-sm ${plan.popular ? 'text-navy-300' : 'text-navy-500'}`}>{plan.period}</span>
                  )}
                </div>
                <p className={`mt-2 text-sm ${plan.popular ? 'text-navy-300' : 'text-navy-500'}`}>{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check className={`w-4 h-4 mt-0.5 shrink-0 ${plan.popular ? 'text-emerald-400' : 'text-emerald-500'}`} />
                    <span className={`text-sm ${plan.popular ? 'text-navy-200' : 'text-navy-600'}`}>{f}</span>
                  </li>
                ))}
                {plan.notIncluded.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 opacity-50">
                    <X className="w-4 h-4 mt-0.5 shrink-0 text-navy-400" />
                    <span className="text-sm text-navy-400">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`block w-full text-center px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-sky-500 to-sky-600 text-white shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 hover:-translate-y-0.5'
                    : 'bg-navy-900 text-white hover:bg-navy-800 hover:-translate-y-0.5'
                }`}
              >
                {plan.cta}
                <ArrowRight className="inline w-4 h-4 ml-1.5" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
