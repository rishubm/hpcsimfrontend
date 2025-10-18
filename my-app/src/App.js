import React, { useState } from 'react';
import { Database, Cpu, Brain, Zap, Activity, MessageSquare, TrendingUp, Radio } from 'lucide-react';
import './App.css';

const App = () => {
  const [activeLayer, setActiveLayer] = useState(null);
  const [hoveredStep, setHoveredStep] = useState(null);

  const layers = {
    input: {
      title: "Data Input Layer",
      gradient: "from-blue-600 to-blue-400",
      icon: Database,
      components: [
        { name: "Raspberry Pi 'Racecar'", tech: "FastF1 API + Python", items: [
          "Live telemetry replay",
          "Speed, throttle, brake data",
          "Tire temps & pressures",
          "Fuel level, ERS state"
        ]},
        { name: "External Data Sources", tech: "APIs + Scrapers", items: [
          "Competitor positions & pace",
          "Weather: temp, rain, wind",
          "Track conditions & grip",
          "Historical race data"
        ]},
        { name: "Team Inputs", tech: "Manual Entry", items: [
          "Strategy constraints",
          "Risk tolerance settings",
          "Tire allocation remaining",
          "Fuel targets"
        ]}
      ]
    },
    hpc: {
      title: "HPC Simulation Layer (Mock)",
      gradient: "from-purple-600 to-purple-400",
      icon: Cpu,
      components: [
        { name: "Data Processing", tech: "Python + RAG", items: [
          "Ingest telemetry streams",
          "Context aggregation",
          "Feature engineering",
          "Time-series alignment"
        ]},
        { name: "Simulation Engine", tech: "LLM + Rules", items: [
          "Tire degradation models",
          "Fuel consumption curves",
          "Engine stress analysis",
          "Brake temp predictions",
          "Pit window optimization",
          "Race position probabilities"
        ]},
        { name: "Output Generation", tech: "JSON + Tables", items: [
          "Strategy scenarios (50+)",
          "Probability distributions",
          "Time-series forecasts",
          "Risk assessments",
          "Add 2-5s latency (realistic)"
        ]}
      ]
    },
    ai: {
      title: "AI Intelligence Layer (Core Innovation)",
      gradient: "from-cyan-500 to-teal-400",
      icon: Brain,
      components: [
        { name: "Data Intake", tech: "WebSocket + REST", items: [
          "Real-time HPC output stream",
          "Current race state tracking",
          "Historical decision log",
          "Engineer feedback loop"
        ]},
        { name: "Intelligence Engine", tech: "Gemini API", items: [
          "Strategy ranking & filtering",
          "Natural language generation",
          "Risk/reward analysis",
          "Context-aware reasoning",
          "Multi-objective optimization"
        ]},
        { name: "Output Formatting", tech: "Specialized Prompts", items: [
          "Driver audio script generation",
          "Engineer brief formatting",
          "ECU command structuring",
          "Confidence score calculation"
        ]}
      ]
    },
    output: {
      title: "Output & Control Layer",
      gradient: "from-green-500 to-emerald-400",
      icon: Zap,
      components: [
        { name: "Driver Audio", tech: "Text-to-Speech API", items: [
          "Concise radio messages",
          "Critical alerts prioritized",
          "British accent (authentic)",
          "Max 10 second clips"
        ]},
        { name: "Engineer Dashboard", tech: "React + WebSocket", items: [
          "Top 3 strategy cards",
          "Probability visualizations",
          "Competitor comparison",
          "What-if scenario explorer",
          "Live telemetry overlay"
        ]},
        { name: "Car Control", tech: "JSON Commands", items: [
          "Fuel map adjustments",
          "ERS deploy strategy",
          "Brake balance tweaks",
          "Engine mode changes",
          "Visual command log"
        ]}
      ]
    }
  };

  return (
    <div className="app-container">
      {/* Animated Background */}
      <div className="bg-animation"></div>
      
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="title-wrapper">
            <h1 className="main-title">F1 AI Strategy System</h1>
            <div className="title-underline"></div>
          </div>
          <p className="subtitle">A blueprint for an F1 AI Strategy System</p>
        </div>
      </header>

      {/* Data Flow Visualization */}
      <section className="flow-section">
        <h2 className="section-title">System Data Flow</h2>
        <div className="flow-container">
          {['input', 'hpc', 'ai', 'output'].map((key, idx) => {
            const layer = layers[key];
            const Icon = layer.icon;
            return (
              <React.Fragment key={key}>
                <div 
                  className={`flow-node ${activeLayer === key ? 'active' : ''}`}
                  onMouseEnter={() => setActiveLayer(key)}
                  onMouseLeave={() => setActiveLayer(null)}
                >
                  <div className={`node-circle bg-gradient-to-br ${layer.gradient}`}>
                    <Icon size={32} className="node-icon" />
                  </div>
                  <span className="node-label">{layer.title.split(' ')[0]}</span>
                </div>
                {idx < 3 && (
                  <div className="flow-arrow">
                    <div className="arrow-line"></div>
                    <div className="arrow-head"></div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
        
        <div className="feedback-badge">
          <Activity size={20} />
          <span>Closed Loop Feedback</span>
          <span className="badge-detail">(Actual vs Predicted Performance)</span>
        </div>
      </section>

      {/* Layer Details */}
      <section className="layers-section">
        {Object.entries(layers).map(([key, data]) => {
          const Icon = data.icon;
          const isActive = activeLayer === key;
          
          return (
            <div 
              key={key}
              className={`layer-card ${isActive ? 'active' : ''}`}
              onClick={() => setActiveLayer(isActive ? null : key)}
            >
              <div className="layer-card-header">
                <div className={`layer-icon bg-gradient-to-br ${data.gradient}`}>
                  <Icon size={28} />
                </div>
                <h3 className="layer-card-title">{data.title}</h3>
                <div className="expand-indicator">{isActive ? '−' : '+'}</div>
              </div>

              {isActive && (
                <div className="layer-content">
                  {data.components.map((comp, idx) => (
                    <div key={idx} className="component-card">
                      <h4 className="component-name">{comp.name}</h4>
                      <p className="component-tech">{comp.tech}</p>
                      <ul className="component-list">
                        {comp.items.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Tech Stack */}
      <section className="tech-section">
        <h2 className="section-title">Technology Stack</h2>
        <div className="tech-grid">
          <div className="tech-card">
            <h3>Hardware</h3>
            <ul>
              <li>Raspberry Pi 4</li>
              <li>LED indicators</li>
              <li>Speaker (audio)</li>
            </ul>
          </div>
          <div className="tech-card">
            <h3>Data & APIs</h3>
            <ul>
              <li>FastF1 Python</li>
              <li>Weather APIs</li>
              <li>WebSockets</li>
            </ul>
          </div>
          <div className="tech-card">
            <h3>AI/ML</h3>
            <ul>
              <li>Gemini API</li>
              <li>RAG (LangChain)</li>
              <li>TTS (ElevenLabs)</li>
            </ul>
          </div>
          <div className="tech-card">
            <h3>Frontend</h3>
            <ul>
              <li>React + Tailwind</li>
              <li>Recharts</li>
              <li>Real-time updates</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Demo Flow */}
      <section className="demo-section">
        <div className="demo-header">
          <MessageSquare size={32} />
          <h2>Demo Flow (5 minutes)</h2>
        </div>
        <div className="demo-steps">
          {[
            { title: "Setup Scene", desc: "Show Raspberry Pi \"racecar\" with live telemetry dashboard. Start race simulation (Lap 15/58 of Monaco GP)." },
            { title: "Data Flow", desc: "Highlight telemetry streaming to HPC. Show mock HPC churning through simulations (progress bar, 2-5s delay)." },
            { title: "AI Magic", desc: "Display Gemini processing HPC output. Show \"thinking\" animation, then reveal Top 3 strategies on engineer dashboard." },
            { title: "Multi-Output", desc: "Simultaneously play driver audio (\"Box this lap. Mediums.\"), update dashboard with recommendation, and show ECU command sent to car." },
            { title: "What-If", desc: "Engineer clicks \"What if we stay out?\" System instantly re-runs analysis and shows updated probabilities." },
            { title: "Close Loop", desc: "Fast-forward simulation. Show actual vs predicted lap times. System learns and adjusts confidence scores." }
          ].map((step, idx) => (
            <div 
              key={idx}
              className={`demo-step ${hoveredStep === idx ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredStep(idx)}
              onMouseLeave={() => setHoveredStep(null)}
            >
              <div className="step-number">{idx + 1}</div>
              <div className="step-content">
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Innovation Highlight */}
      <section className="innovation-section">
        <div className="innovation-header">
          <Brain size={40} />
          <h2>Core Innovation: The Intelligence Bridge</h2>
        </div>
        <p className="innovation-intro">
          While F1 teams have powerful HPC and skilled engineers, there's no intelligent middleware translating raw computational output into immediate, actionable decisions. Our system fills this gap by:
        </p>
        <div className="innovation-grid">
          <div className="innovation-card">
            <TrendingUp size={32} />
            <h3>Real-Time Synthesis</h3>
            <p>Processes 75M+ data points into top 3 options in under 5 seconds</p>
          </div>
          <div className="innovation-card">
            <Radio size={32} />
            <h3>Multi-Format Output</h3>
            <p>Generates driver audio, engineer reports, and car controls from single analysis</p>
          </div>
          <div className="innovation-card">
            <Activity size={32} />
            <h3>Adaptive Learning</h3>
            <p>Feedback loop improves predictions and matches team preferences over time</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default App;