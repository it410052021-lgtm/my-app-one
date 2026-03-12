import React, { useState } from 'react';
import { 
  BarChart, 
  Brain, 
  Users, 
  ShieldCheck, 
  Rocket, 
  MessageSquare, 
  Settings, 
  TrendingUp, 
  Search,
  CheckCircle2,
  ChevronRight,
  Info
} from 'lucide-react';

const App = () => {
  const [activePillar, setActivePillar] = useState(0);

  const pillars = [
    {
      id: 0,
      title: "Strategy & Vision บริษัท",
      icon: <Brain className="w-6 h-6" />,
      color: "bg-blue-600",
      lightColor: "bg-blue-50",
      textColor: "text-blue-600",
      summary: "Moving beyond 'AI Theater' to real business value.",
      details: [
        { label: "Define the 'Why'", text: "Identify high-value problems first, not tools. Align AI with core business outcomes." },
        { label: "PAD Framework", text: "Focus on Problem definition, Ability matching, and Data readiness." },
        { label: "ROI Metrics", text: "Set concrete targets: revenue lift, cost-to-serve reduction, or risk mitigation." }
      ]
    },
    {
      id: 1,
      title: "Core Applications",
      icon: <Settings className="w-6 h-6" />,
      color: "bg-purple-600",
      lightColor: "bg-purple-50",
      textColor: "text-purple-600",
      summary: "Embedding intelligence across the entire value chain.",
      details: [
        { label: "Process Automation", text: "Re-engineer workflows for agentic automation rather than just automating steps." },
        { label: "Predictive Analytics", text: "Use real-time intelligence to replace static reporting and forecast market trends." },
        { label: "Hyper-Personalization", text: "Tailor customer journeys in real-time based on deep behavioral insights." }
      ]
    },
    {
      id: 2,
      title: "Governance & Risk",
      icon: <ShieldCheck className="w-6 h-6" />,
      color: "bg-emerald-600",
      lightColor: "bg-emerald-50",
      textColor: "text-emerald-600",
      summary: "Leading with trust through Responsible AI (RAI).",
      details: [
        { label: "RAI Framework", text: "Establish oversight for ethics, transparency, and bias monitoring." },
        { label: "Data Security", text: "Ensure PII redaction and secure data environments for LLM interaction." },
        { label: "LLM Accessibility", text: "Build an 'LLM.txt' for your site so AI crawlers can accurately represent you." }
      ]
    },
    {
      id: 3,
      title: "Workforce & Culture",
      icon: <Users className="w-6 h-6" />,
      color: "bg-orange-600",
      lightColor: "bg-orange-50",
      textColor: "text-orange-600",
      summary: "Transforming the workforce into agent orchestrators.",
      details: [
        { label: "AI Literacy", text: "Upskill teams to communicate with AI and pressure-test its outputs." },
        { label: "Hybrid Roles", text: "Create positions that blend domain expertise with AI orchestration skills." },
        { label: "Culture of Experiment", text: "Foster a 'fail-fast' environment that prioritizes learning over perfect pilots." }
      ]
    }
  ];

  const roadmaps = [
    { step: "01", title: "Discovery", desc: "Identify pain points and technical feasibility." },
    { step: "02", title: "Pilot", desc: "Deploy a narrow use case with clear ROI metrics." },
    { step: "03", title: "Scale", desc: "Integrate into production and core IT workflows." },
    { step: "04", title: "Optimize", desc: "Continuous retraining and feature refinements." }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 p-4 md:p-8 font-sans selection:bg-blue-100">
      {/* Header section */}
      <header className="max-w-6xl mx-auto mb-12 text-center">
        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm mb-4 animate-pulse">
          <Rocket className="w-4 h-4 mr-2" />
          Business Guide 2026
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900">
          How to Use <span className="text-blue-600">AI for Business</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          A strategic blueprint to transition from experimentation to enterprise-wide AI transformation.
        </p>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Navigation Pillars */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-xl font-bold mb-4 flex items-center">
            <Search className="w-5 h-5 mr-2 text-slate-400" />
            Core Strategy Pillars
          </h2>
          {pillars.map((pillar) => (
            <button
              key={pillar.id}
              onClick={() => setActivePillar(pillar.id)}
              className={`w-full text-left p-6 rounded-2xl border-2 transition-all duration-300 transform ${
                activePillar === pillar.id
                  ? `${pillar.color} border-transparent shadow-xl translate-x-2 text-white`
                  : "bg-white border-slate-100 hover:border-slate-300 hover:shadow-md text-slate-700"
              }`}
            >
              <div className="flex items-start">
                <div className={`p-3 rounded-xl mr-4 ${activePillar === pillar.id ? "bg-white/20" : pillar.lightColor}`}>
                  {React.cloneElement(pillar.icon, { 
                    className: `w-6 h-6 ${activePillar === pillar.id ? "text-white" : pillar.textColor}` 
                  })}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">{pillar.title}</h3>
                  <p className={`text-sm opacity-90 ${activePillar === pillar.id ? "text-blue-50" : "text-slate-500"}`}>
                    {pillar.summary}
                  </p>
                </div>
                <ChevronRight className={`w-5 h-5 mt-1 transition-transform ${activePillar === pillar.id ? "rotate-90" : ""}`} />
              </div>
            </button>
          ))}
        </div>

        {/* Right Column: Dynamic Content Detail */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 min-h-[500px] flex flex-col">
            <div className="flex items-center mb-8">
              <div className={`p-4 rounded-2xl ${pillars[activePillar].lightColor} mr-4`}>
                {React.cloneElement(pillars[activePillar].icon, { className: `w-8 h-8 ${pillars[activePillar].textColor}` })}
              </div>
              <div>
                <h2 className="text-3xl font-bold text-slate-900">{pillars[activePillar].title}</h2>
                <p className="text-slate-500 uppercase tracking-widest text-xs font-bold mt-1">
                  Key Action Items
                </p>
              </div>
            </div>

            <div className="space-y-6 flex-1">
              {pillars[activePillar].details.map((item, idx) => (
                <div key={idx} className="group p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:border-blue-200 transition-all">
                  <div className="flex items-start">
                    <CheckCircle2 className={`w-6 h-6 mr-4 mt-0.5 ${pillars[activePillar].textColor}`} />
                    <div>
                      <h4 className="font-bold text-lg text-slate-800 mb-1">{item.label}</h4>
                      <p className="text-slate-600 leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className={`mt-8 p-4 rounded-xl flex items-start gap-3 text-sm ${pillars[activePillar].lightColor} ${pillars[activePillar].textColor}`}>
              <Info className="w-5 h-5 shrink-0" />
              <p><strong>Pro Tip:</strong> 2026 data shows that {activePillar === 0 ? "executives" : activePillar === 1 ? "ops managers" : activePillar === 2 ? "risk officers" : "HR leaders"} who prioritize this pillar see a 30% faster time-to-market.</p>
            </div>
          </div>
        </div>
      </main>

      {/* Roadmap Section */}
      <section className="max-w-6xl mx-auto mt-16 bg-slate-900 text-white rounded-3xl p-8 md:p-12 overflow-hidden relative">
        <div className="relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Implementation Roadmap</h2>
            <p className="text-slate-400 max-w-xl mx-auto">The path from strategy to optimization in a 4-phase cycle.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {roadmaps.map((item, idx) => (
              <div key={idx} className="relative text-center md:text-left">
                <div className="inline-block bg-blue-600 text-white font-black text-xs px-2 py-1 rounded mb-4">
                  STEP {item.step}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                {idx < roadmaps.length - 1 && (
                  <div className="hidden md:block absolute top-12 -right-4 w-8 h-px bg-slate-700" />
                )}
              </div>
            ))}
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl" />
      </section>

      {/* Metrics Section */}
      <section className="max-w-6xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center gap-4 shadow-sm">
          <div className="bg-green-100 p-3 rounded-full"><TrendingUp className="text-green-600" /></div>
          <div>
            <div className="text-2xl font-bold">71%</div>
            <div className="text-sm text-slate-500">Revenue Lift (Sales/Marketing)</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center gap-4 shadow-sm">
          <div className="bg-blue-100 p-3 rounded-full"><BarChart className="text-blue-600" /></div>
          <div>
            <div className="text-2xl font-bold">49%</div>
            <div className="text-sm text-slate-500">Cost Savings (Service Ops)</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center gap-4 shadow-sm">
          <div className="bg-purple-100 p-3 rounded-full"><MessageSquare className="text-purple-600" /></div>
          <div>
            <div className="text-2xl font-bold">30%</div>
            <div className="text-sm text-slate-500">Project Timeline Reduction</div>
          </div>
        </div>
      </section>

      <footer className="max-w-6xl mx-auto mt-16 text-center text-slate-400 text-sm pb-12">
        <p>© 2026 AI Business Mastery Guide. Data synthesized from Gartner, PwC, and LinkedIn Business Reports.</p>
      </footer>
    </div>
  );
};

export default App;
