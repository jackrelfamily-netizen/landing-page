import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Wand2, Zap, Code, ArrowRight, Copy, Check } from 'lucide-react';

const tabs = [
  {
    id: 'no-code',
    icon: Wand2,
    label: 'No-Code',
    title: 'Describe Your Vision, AI Builds It',
    description: 'No coding experience? No problem. Modern AI assistants like Claude, ChatGPT, Cursor AI, and tools like Bolt.new and v0.dev can generate entire applications from conversational descriptions.',
    example: {
      title: 'Example prompt to Claude or ChatGPT:',
      code: `"Create a web app for basketball card collectors that:
- Lets users upload card photos
- Uses CardSight AI to identify the card
- Shows card details and recent market prices
- Saves cards to a personal collection
- Has a clean, modern interface

Use CardSight's REST API for card recognition."`,
    },
    bestFor: 'Complete beginners, collectors with app ideas, rapid prototyping',
  },
  {
    id: 'ai',
    icon: Zap,
    label: 'AI Assistant',
    title: 'Let AI Code With CardSight',
    description: 'Use Claude Code, Cursor, or GitHub Copilot to accelerate your development. The MCP integration means your AI assistant can directly access CardSight\'s API documentation and test endpoints.',
    example: {
      title: 'Using Claude Code with MCP:',
      code: `// Claude can directly call CardSight through MCP
// Just describe what you want:

"Add a card scanner feature to my React app
that uses CardSight AI. When the user uploads
a photo, identify the card and display the
name, set, year, and current market price."

// Claude generates the complete component,
// API calls, and error handling automatically.`,
    },
    bestFor: 'Developers using AI tools, rapid prototyping, hackathons',
  },
  {
    id: 'code',
    icon: Code,
    label: 'Code',
    title: 'Direct API Integration',
    description: 'Full REST API with comprehensive documentation, SDKs for Python and JavaScript, and webhook support for real-time updates.',
    example: {
      title: 'Python SDK Example:',
      code: `import cardsight

client = cardsight.Client(api_key="your_key")

# Identify a card from an image
result = client.identify(
    image="path/to/card.jpg",
    sport="baseball"
)

print(f"Card: {result.name}")
print(f"Set: {result.set} ({result.year})")
print(f"Price: ${result.market_price}")
# Card: Mike Trout
# Set: 2011 Topps Update (2011)
# Price: $425.00`,
    },
    bestFor: 'Experienced developers, production applications, enterprise',
  },
];

function CodeBlock({ code, title }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl overflow-hidden bg-navy-950 border border-navy-800/50 shadow-2xl">
      <div className="flex items-center justify-between px-4 py-3 bg-navy-900/50 border-b border-navy-800/50">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-xs text-navy-400 ml-2">{title}</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-navy-400 hover:text-white transition-colors px-2 py-1 rounded-md hover:bg-white/5"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="p-5 text-sm text-navy-200 overflow-x-auto leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function HowItWorks() {
  const [activeTab, setActiveTab] = useState('no-code');
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true, margin: '-50px' });
  const activeContent = tabs.find((t) => t.id === activeTab);

  return (
    <section id="how-it-works" className="relative py-24 lg:py-32 bg-mesh overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headingRef} className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-50 border border-violet-100 text-sm font-medium text-violet-600 mb-6"
          >
            <Zap className="w-4 h-4" />
            The AI Development Revolution
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight text-balance"
          >
            Build Your Dream Card App in{' '}
            <span className="gradient-text">Days, Not Months</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-navy-500"
          >
            Whether you code or not, CardSight AI makes building trading card applications accessible to everyone.
          </motion.p>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* Left side - info panel */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex lg:flex-col gap-2 mb-8">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-3 px-5 py-4 rounded-xl text-left transition-all duration-300 w-full ${
                      isActive
                        ? 'glass-card shadow-lg shadow-navy-900/5 border-sky-200'
                        : 'hover:bg-white/40'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-300 ${
                      isActive ? 'bg-gradient-to-br from-sky-500 to-sky-600 text-white shadow-lg shadow-sky-500/25' : 'bg-navy-100 text-navy-500'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className={`text-sm font-semibold transition-colors ${isActive ? 'text-navy-900' : 'text-navy-600'}`}>
                        {tab.label}
                      </div>
                      <div className="text-xs text-navy-400 hidden lg:block">
                        {tab.bestFor.split(',')[0]}
                      </div>
                    </div>
                    {isActive && <ArrowRight className="w-4 h-4 ml-auto text-sky-500 hidden lg:block" />}
                  </button>
                );
              })}
            </div>

            {/* Description */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-xl font-bold text-navy-900 mb-3">{activeContent.title}</h3>
                <p className="text-navy-500 leading-relaxed mb-4">{activeContent.description}</p>
                <p className="text-sm">
                  <span className="font-semibold text-navy-700">Best for: </span>
                  <span className="text-navy-500">{activeContent.bestFor}</span>
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right side - code block */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <CodeBlock code={activeContent.example.code} title={activeContent.example.title} />
              </motion.div>
            </AnimatePresence>

            <motion.a
              href="#cta"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-sky-500 to-sky-600 shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 transition-all duration-300"
            >
              Get Your Free API Key to Start Building
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
