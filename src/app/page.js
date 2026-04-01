"use client";

import { useState, useEffect, useRef } from "react";
import Chart from 'chart.js/auto';


const dailyStrategy = [
  { id: 'monday', day: 'Monday', theme: 'How to Become Happy', icon: '☀️', color: 'bg-yellow-100 border-yellow-300 text-yellow-800', activeColor: 'bg-yellow-500 text-white', desc: 'Mondays are stressful. People are commuting, starting work, and feeling the "Monday Blues". Content about happiness, mood lifting, and positive psychology performs exceptionally well as an antidote to this anxiety.', strategy: 'Use bright, uplifting colors. Titles should promise a simple, actionable shift.' },
  { id: 'tuesday', day: 'Tuesday', theme: 'Rich vs Poor', icon: '💰', color: 'bg-green-100 border-green-300 text-green-800', activeColor: 'bg-green-600 text-white', desc: 'By Tuesday, the reality of the "rat race" has set in. Viewers are highly receptive to content about escaping the system, wealth accumulation, and the psychological differences between classes.', strategy: 'High contrast thumbnails (split screen: poor habit vs rich habit). Use numbers and authoritative hooks.' },
  { id: 'wednesday', day: 'Wednesday', theme: 'Health & Discipline', icon: '🏋️', color: 'bg-red-100 border-red-300 text-red-800', activeColor: 'bg-red-600 text-white', desc: 'Hump day. Energy is dipping. People need a kick. Content focused on discipline, fixing health routines, and overcoming lethargy hits the algorithm perfectly as people search for mid-week motivation.', strategy: 'Slightly aggressive/tough-love tone. "Stop doing this..." or "The harsh truth about..."' },
  { id: 'thursday', day: 'Thursday', theme: 'Habits & Motivation', icon: '⚙️', color: 'bg-blue-100 border-blue-300 text-blue-800', activeColor: 'bg-blue-600 text-white', desc: 'Looking towards the weekend, people want to plan better. Habit formation, productivity hacks, and psychological tricks to maintain motivation are highly searchable.', strategy: 'Focus on "systems" over pure motivation. Reference books indirectly.' },
  { id: 'friday', day: 'Friday', theme: 'General Psychology', icon: '🧠', color: 'bg-purple-100 border-purple-300 text-purple-800', activeColor: 'bg-purple-600 text-white', desc: 'Heading into the weekend, existential and introspective thoughts peak. Topics like "Why you feel lonely at 3 AM," generational psychology, and staying home alone resonate deeply with the weekend isolation vibe.', strategy: 'Darker, moody thumbnails (blues/purples). Use highly relatable, deeply personal questions as hooks.' }
];

const generateScripts = (baseTitles, variations) => {
  let scripts = [];
  baseTitles.forEach(title => scripts.push({ title: title, type: 'Core Concept' }));
  let count = baseTitles.length, i = 0, v = 0;
  while(count < 60) {
      scripts.push({ title: `${baseTitles[i]} ${variations[v]}`, type: 'Algorithm Variant' });
      i++;
      if(i >= baseTitles.length) { i = 0; v = (v + 1) % variations.length; }
      count++;
  }
  return scripts;
};

const scriptVault = {
  'monday': generateScripts(["How to Be Happy (When Everything is Going Wrong)", "The 1% Rule for a Happier Life", "Why You Are Unhappy (And How to Fix It Today)", "I Tried the 'Happy Routine' for 30 Days", "7 Signs You Are Secretly Unhappy", "Stop Doing This if You Want to Be Happy", "The Psychology of True Happiness Explained", "How to Rewire Your Brain for Joy", "The Morning Habit That Changes Your Entire Day", "Why Intelligent People Are Often Less Happy", "How to Be Happy Alone", "The 'Let Them' Theory Will Change Your Life", "How to Stop Overthinking and Start Living", "The Minimalist Approach to Happiness", "Find Joy in the Ordinary (Psychology)"], ["(Backed by Science)", "[2026 Update]", "- Watch This", "(Psychology)", "(It Actually Works)"]),
  'tuesday': generateScripts(["Rich vs Poor: The Hidden Mindset Difference", "7 Habits That Are Keeping You Poor", "How to Think Like a Millionaire", "The Psychology of Money Explained", "Why You Can't Save Money (The Psychological Trap)", "Middle Class vs Wealthy Habits", "The 'Rich' Mindset Shift You Need Today", "Stop Buying These 5 Things to Build Wealth", "How the Rich Use Debt (Psychology of Leverage)", "The Money Secret They Don't Teach in School", "Why Working Hard Doesn't Make You Rich", "The Stealth Wealth Psychology", "How to Escape the Rat Race Mentally", "Financial Trauma: Why You Fear Money", "The Difference Between Fake Rich and Real Wealth"], ["- Exposed", "(Brutal Truth)", "- Financial Psychology", "[Must Watch]", "(The System)"]),
  'wednesday': generateScripts(["The 1% Rule for Building Unstoppable Discipline", "Why You Lack Discipline (And How to Fix It)", "Dopamine Detox: The Hard Truth About Your Brain", "How to Force Yourself to Do Hard Things", "The Military Method for Discipline", "Health is Wealth: The Psychology of Fitness", "Why You Can't Stick to a Diet (Mindset)", "The 5-Second Rule for Instant Action", "How to Build a Body and Mind of Steel", "Stop Being Lazy: The Psychological Fix", "The Connection Between Gut Health and Brain Power", "How Sleep Deprivation Destroys Your Discipline", "The 'David Goggins' Mindset Explained", "Master Your Impulses (Psychology of Self Control)", "The Morning Routine of Highly Disciplined People"], ["(No Excuses)", "- Neuroscience", "(Try This Today)", "- Brutally Honest", "(Mental Toughness)"]),
  'thursday': generateScripts(["How to Build Habits That Actually Stick", "The Psychology of Motivation (Why You Lose It)", "Atomic Habits: The Most Important Lesson", "7 Micro-Habits That Will Change Your Life in 6 Months", "How to Get Out of a Rut Quickly", "The 2-Minute Rule to Stop Procrastinating", "Why You Lose Motivation After 3 Days", "How to Gamify Your Life for Endless Motivation", "The 'Identity Shift' Trick for Habit Formation", "Keystone Habits: The Domino Effect", "How to Break Bad Habits Instantly", "The Motivation Myth (Why Discipline is Better)", "Create a System, Not a Goal", "How to Fall in Love with the Process", "The Psychology of Consistency"], ["(Proven Method)", "- Habit Psychology", "(Works Fast)", "[Life Changing]", "(Step-by-Step)"]),
  'friday': generateScripts(["Why You Feel Lonely at 3 AM (Psychology)", "The Psychology of Gen X: The Forgotten Generation", "Why You Want to Stay Home Alone All the Time", "7 Signs You Have High-Functioning Anxiety", "The Introvert Advantage Explained", "Why We Self-Sabotage When Things Go Right", "The Psychology of Nostalgia (Why We Miss the Past)", "Why You Push People Away", "The Real Reason You Feel Empty Inside", "Understanding the 'Burnout' Generation", "Why You Overthink Every Interaction", "The Comfort of Melancholy Explained", "Why You Prefer Animals Over People", "The Psychology of Ghosting", "How Childhood Trauma Affects Your Adulthood"], ["- Deep Dive", "(Psych2Go Style)", "(Therapist Explains)", "- The Dark Side", "(Relatable)"])
};

// Markdown parser
function formatAIResponse(text) {
  let html = text
      .replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold mt-3 text-brand-800">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold mt-4 text-brand-900">$1</h2>')
      .replace(/^# (.*$)/gim, '<h2 class="text-2xl font-bold mt-5 text-brand-900">$1</h2>')
      .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/gim, '<em>$1</em>')
      .replace(/^\* (.*$)/gim, '<li class="ml-4 list-disc">$1</li>')
      .replace(/^- (.*$)/gim, '<li class="ml-4 list-disc">$1</li>')
      .replace(/\n/g, '<br>');
  return html;
}

export default function Page() {
  const [apiKey, setApiKey] = useState("");
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  
  const [currentDay, setCurrentDay] = useState('monday');
  const [activeDayData, setActiveDayData] = useState(dailyStrategy[0]);
  
  const [aiState, setAiState] = useState({ isOpen: false, loading: false, title: '', subtitle: '', rawContent: '', formattedContent: '' });

  const chartRef = useRef(null);

  useEffect(() => {
    // Load local storage API key for the deployed site
    const stored = localStorage.getItem("openai_api_key");
    if (stored) {
      setApiKey(stored);
    } else {
      setApiKey("");
    }
  }, []);

  useEffect(() => {
    if (!chartRef.current) return;
    const ctx = chartRef.current.getContext('2d');
    
    // Cleanup old chart
    if (window.growthChartInstance) {
      window.growthChartInstance.destroy();
    }

    try {
      window.growthChartInstance = new Chart(ctx, {
        type: 'line',
      data: {
          labels: Array.from({length: 12}, (_, i) => `Week ${i+1}`),
          datasets: [
              { label: '1 Video / Week', data: [1000, 1200, 1500, 1800, 2200, 2600, 3100, 3700, 4400, 5200, 6100, 7100], borderColor: '#94a3b8', backgroundColor: 'rgba(148, 163, 184, 0.1)', borderWidth: 2, tension: 0.4, fill: true },
              { label: '5 Videos / Week (Project 5X)', data: [5000, 7500, 11000, 16000, 23000, 32000, 45000, 62000, 85000, 115000, 155000, 210000], borderColor: '#4f46e5', backgroundColor: 'rgba(79, 70, 229, 0.15)', borderWidth: 3, tension: 0.4, fill: true }
          ]
      },
      options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { position: 'top' }, tooltip: { mode: 'index', intersect: false } },
          scales: { y: { beginAtZero: true, grid: { color: '#f1f5f9' }, ticks: { callback: v => v >= 1000 ? (v/1000) + 'k' : v } }, x: { grid: { display: false } } },
          interaction: { mode: 'nearest', axis: 'x', intersect: false }
      }
    });
    } catch (e) { console.error("Chart error:", e); }
  }, []);

  const saveApiKey = (key) => {
    localStorage.setItem("openai_api_key", key);
    setApiKey(key);
    setShowApiKeyModal(false);
  };

  const handleDaySelect = (day) => {
    setCurrentDay(day.id);
    setActiveDayData(day);
  };

  const executeAiRequest = async (modalTitle, targetSubtitle, promptInstructions) => {
    if (!apiKey) {
      setShowApiKeyModal(true);
      return;
    }

    setAiState({ isOpen: true, loading: true, title: modalTitle, subtitle: targetSubtitle, rawContent: '', formattedContent: '' });

    try {
      const response = await fetch('/api/openai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          apiKey,
          prompt: promptInstructions,
          systemInstruction: "You are an expert YouTube strategist and scriptwriter specializing in the psychology, habits, and self-improvement niche for 2D stickman animation channels. Provide highly actionable, concise, and structured advice. Use markdown formatting."
        })
      });
      
      const data = await response.json();
      if (data.error) throw new Error(data.error);

      setAiState({ 
        isOpen: true, 
        loading: false, 
        title: modalTitle, 
        subtitle: targetSubtitle, 
        rawContent: data.result, 
        formattedContent: formatAIResponse(data.result)
      });
    } catch (e) {
      setAiState({ 
        isOpen: true, 
        loading: false, 
        title: "Error", 
        subtitle: "", 
        rawContent: e.message, 
        formattedContent: `<p class="text-red-500 font-bold">${e.message}</p>` 
      });
    }
  };

  const genScript = (title, dayData) => {
    executeAiRequest(
      "📝 Generate Script (< 600 words)", 
      title, 
      `Write a YouTube script under 600 words for a video titled "${title}". 
      This is for a 2D stick-man animation channel (like Improvement Pill). 
      The theme is ${dayData.theme}. 
      Ensure the script is highly engaging, fast-paced, and has visual cues in brackets [like this] specifically meant for simple stickman drawings on a white background. Include a strong hook, body, and outro call to action.`
    );
  };

  const genImagePrompts = (title, dayData) => {
    executeAiRequest(
      "🎨 Generate Image Prompts", 
      title, 
      `I am creating a 2D stickman animation video titled "${title}". 
      I need you to generate exactly 5 image generation prompts I can copy/paste into Midjourney or DALL-E to generate assets or storyboard scenes for this video. 
      Only return the raw prompts formatted as a bulleted list, optimizing for black/white stick figure line art style.`
    );
  };

  const genAnimationLogic = (title, dayData) => {
    executeAiRequest(
      "🎬 Animation Logic & Analysis", 
      title, 
      `Analyze the concept for a video titled "${title}" which uses a 2D stickman style.
      Break down the video into 4 major scenes and tell me exactly:
      1. Where we need dynamic animation (e.g. stickman walking, drawing elements).
      2. Where we can use static, cost-saving frames (just panning or voiceover over a static stick figure).
      Give me the precise Animation Prompts / Instructions for the animator.`
    );
  };

  const genTrends = (title, dayData) => {
    executeAiRequest(
      "📈 Trend Analysis", 
      title, 
      `Analyze the current YouTube trend for the niche of "${dayData.theme}", specifically for the video idea "${title}".
      Tell me:
      1. Why is this topic working right now?
      2. What is the psychological hook that makes people click?
      3. What is the perfect thumbnail style for a 2D stickman channel for this specific video?`
    );
  };

  const genIdeas = (title, dayData) => {
    executeAiRequest(
      "💡 Brainstorm Variations", 
      title, 
      `The core concept is "${title}". 
      Generate 5 completely new, controversial, or highly-clickable title variations based on this exact topic.
      Also provide a 1 sentence premise for each new title that fits a 2D stickman animation format.`
    );
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(aiState.rawContent);
    alert("Copied to clipboard!");
  };

  // Styles injected inline to avoid global css conflicts where possible
  return (
    <div className="min-h-screen bg-brand-50 text-brand-700 font-sans antialiased pb-20">
      
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between h-16 items-center">
                  <div className="flex items-center space-x-2">
                      <span className="text-2xl">🔥</span>
                      <span className="font-bold text-xl text-brand-900 tracking-tight hidden sm:block">Project 5X</span>
                  </div>
                  <div className="flex items-center space-x-4 md:space-x-8">
                      <a href="#schedule" className="hidden md:block text-brand-500 hover:text-accent-main transition font-medium">Weekly Flow</a>
                      <a href="#vault" className="hidden md:block text-brand-500 hover:text-accent-main transition font-medium">300 Script Vault</a>
                      <button onClick={() => setShowApiKeyModal(true)} className="flex items-center space-x-2 bg-brand-100 hover:bg-brand-200 text-brand-700 px-3 py-1.5 rounded-lg font-medium transition text-sm">
                          <span>🔑</span>
                          <span>{apiKey ? "API Key Set" : "Set API Key"}</span>
                      </button>
                  </div>
              </div>
          </div>
      </nav>

      {/* Hero Section */}
      <header className="bg-brand-900 text-white py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
                  From 20 to <span className="text-accent-success">Hyper-Growth</span>
              </h1>
              <p className="text-xl text-brand-300 max-w-3xl mx-auto mb-8">
                  You've built the foundation with 20 videos. Now, we trigger the YouTube algorithm with a high-velocity, 5-videos-per-week strategy targeting the most viral psychological frameworks.
              </p>
              <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 mt-6">
                  <a href="#vault" className="bg-accent-main hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-lg transition shadow-lg inline-block text-center">Access the Script Vault</a>
                  <a href="#schedule" className="bg-brand-700 hover:bg-brand-600 text-white font-bold py-3 px-8 rounded-lg transition inline-block text-center">View Schedule</a>
              </div>
          </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24">
        
        {/* Trends */}
        <section id="trends" className="scroll-mt-20">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-brand-900 mb-4">Why 5 Days a Week? The Data.</h2>
                <p className="text-brand-500 max-w-2xl mx-auto">
                    The self-improvement and psychology education niche has experienced a <strong>+55% search surge</strong>. 
                </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 items-center">
                <div className="w-full lg:w-1/2">
                    <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-brand-200">
                        <h3 className="text-xl font-bold text-brand-900 mb-4">The Algorithmic compounding Effect</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <span className="text-accent-success mr-3 text-lg">📈</span>
                                <div><strong className="text-brand-800">Recommendation Density:</strong> By uploading daily, your videos recommend each other.</div>
                            </li>
                            <li className="flex items-start">
                                <span className="text-accent-success mr-3 text-lg">⚙️</span>
                                <div><strong className="text-brand-800">Rapid A/B Testing:</strong> 5 videos a week means 20 data points a month. You will discover your winning 2D stickman thumbnail styles fast.</div>
                            </li>
                        </ul>
                    </div>
                </div>
                
                <div className="w-full lg:w-1/2">
                    <div className="relative w-full max-w-[800px] h-[350px] bg-white rounded-xl p-4 shadow-sm border border-brand-200">
                        <canvas ref={chartRef}></canvas>
                    </div>
                </div>
            </div>
        </section>

        {/* Schedule */}
        <section id="schedule" className="scroll-mt-20">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-brand-900 mb-4">The Strategic Weekly Flow</h2>
                <p className="text-brand-500 max-w-2xl mx-auto">We follow the emotional arc of the viewer's work week.</p>
            </div>

            <div className="flex flex-col md:flex-row gap-4 mb-8">
                {dailyStrategy.map(day => (
                  <div 
                    key={day.id} 
                    onClick={() => handleDaySelect(day)}
                    className={`flex-1 rounded-xl border p-4 cursor-pointer transition-all duration-300 transform ${activeDayData.id === day.id ? 'scale-105 shadow-lg ' + day.activeColor : 'hover:-translate-y-1 hover:shadow-md ' + day.color}`}>
                      <div className="text-2xl mb-2">{day.icon}</div>
                      <div className="font-bold text-sm uppercase tracking-wide opacity-80">{day.day}</div>
                      <div className="font-semibold mt-1 leading-tight">{day.theme}</div>
                  </div>
                ))}
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-brand-200 shadow-sm transition-opacity">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-brand-900">{activeDayData.day}: {activeDayData.theme}</h3>
                    <span className="text-3xl">{activeDayData.icon}</span>
                </div>
                <p className="text-brand-600 mb-4 leading-relaxed">{activeDayData.desc}</p>
                <div className="bg-brand-50 p-4 rounded-lg">
                    <strong className="text-brand-800 block mb-2">Thumbnail & Hook Strategy:</strong>
                    <p className="text-brand-600 text-sm">{activeDayData.strategy}</p>
                </div>
            </div>
        </section>

        {/* Vault */}
        <section id="vault" className="scroll-mt-20">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-brand-900 mb-4">The 300 Script Vault & AI Engine</h2>
                <p className="text-brand-500 max-w-2xl mx-auto mb-4">
                    Instantly generate complete scripts, animation instructions, image prompts, and trend analytics powered by OpenAI directly into your Stickman formats.
                </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg border border-brand-200 overflow-hidden">
                <div className="flex overflow-x-auto border-b border-brand-200">
                    {dailyStrategy.map(day => (
                      <button 
                        key={day.id}
                        onClick={() => {
                          setCurrentDay(day.id);
                          setActiveDayData(day);
                        }}
                        className={`whitespace-nowrap py-4 px-6 font-semibold text-sm border-b-2 transition-colors ${day.id === currentDay ? 'border-accent-main text-accent-main bg-indigo-50/50' : 'border-transparent text-brand-500 hover:text-brand-700'}`}>
                          {day.icon} {day.day}
                      </button>
                    ))}
                </div>

                <div className="p-0">
                    <div className="bg-brand-50 px-6 py-3 border-b border-brand-200 flex justify-between items-center">
                        <span className="text-sm font-bold text-brand-700 uppercase tracking-wider">Video Idea / Action Center</span>
                    </div>
                    
                    <div className="max-h-[600px] overflow-y-auto divide-y divide-brand-100">
                        {scriptVault[currentDay].map((script, idx) => (
                          <div key={idx} className="px-4 py-4 hover:bg-brand-50 transition-colors group">
                            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
                                <div className="flex-1">
                                    <h4 className="text-brand-900 font-bold text-lg">{idx + 1}. {script.title}</h4>
                                    <span className="inline-block mt-1 px-2 py-0.5 rounded text-xs font-medium bg-brand-100 text-brand-700">{script.type}</span>
                                </div>
                                
                                {/* AI Action Buttons */}
                                <div className="flex flex-wrap gap-2 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => genScript(script.title, activeDayData)} className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded text-xs font-semibold border border-emerald-200">
                                        📝 Script
                                    </button>
                                    <button onClick={() => genAnimationLogic(script.title, activeDayData)} className="bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-1.5 rounded text-xs font-semibold border border-blue-200">
                                        🎬 Animation Logic
                                    </button>
                                    <button onClick={() => genImagePrompts(script.title, activeDayData)} className="bg-purple-50 hover:bg-purple-100 text-purple-700 px-3 py-1.5 rounded text-xs font-semibold border border-purple-200">
                                        🎨 Prompts
                                    </button>
                                    <button onClick={() => genTrends(script.title, activeDayData)} className="bg-orange-50 hover:bg-orange-100 text-orange-700 px-3 py-1.5 rounded text-xs font-semibold border border-orange-200">
                                        📈 Trends
                                    </button>
                                    <button onClick={() => genIdeas(script.title, activeDayData)} className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded text-xs font-semibold border border-gray-300">
                                        💡 New Ideas
                                    </button>
                                </div>
                            </div>
                          </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
      </main>

      {/* AI Modal */}
      {aiState.isOpen && (
        <div className="fixed inset-0 bg-brand-900 bg-opacity-75 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden">
                <div className="p-5 border-b border-brand-200 flex justify-between items-center bg-brand-50">
                    <div>
                        <h3 className="text-xl font-bold text-brand-900">{aiState.title}</h3>
                        <p className="text-sm text-brand-500 mt-1">{aiState.subtitle}</p>
                    </div>
                    <button onClick={() => setAiState({...aiState, isOpen: false})} className="text-brand-400 hover:text-brand-800 text-3xl leading-none w-10 h-10 flex items-center justify-center rounded-full hover:bg-brand-200 transition">&times;</button>
                </div>
                
                {aiState.loading ? (
                  <div className="p-12 flex flex-col items-center justify-center space-y-4 flex-1">
                      <div className="w-12 h-12 border-4 border-indigo-200 border-t-accent-main rounded-full animate-spin"></div>
                      <p className="text-brand-600 font-medium animate-pulse">Consulting OpenAI...</p>
                  </div>
                ) : (
                  <div 
                    className="p-6 md:p-8 overflow-y-auto flex-1 text-brand-700 leading-relaxed" 
                    dangerouslySetInnerHTML={{ __html: aiState.formattedContent }}>
                  </div>
                )}
                
                <div className="p-4 border-t border-brand-200 bg-brand-50 flex justify-end">
                    <button onClick={copyToClipboard} disabled={aiState.loading} className="text-sm font-medium text-brand-600 bg-white border border-brand-300 hover:bg-brand-50 px-4 py-2 rounded-lg shadow-sm transition disabled:opacity-50">
                        📋 Copy to Clipboard
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* API Key Modal */}
      {showApiKeyModal && (
        <div className="fixed inset-0 bg-brand-900 bg-opacity-75 z-[110] flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
                <div className="p-5 border-b border-brand-200 flex justify-between items-center bg-brand-50 rounded-t-xl">
                    <h3 className="text-lg font-bold text-brand-900">🔑 Configure OpenAI Configuration</h3>
                    <button onClick={() => setShowApiKeyModal(false)} className="text-brand-400 hover:text-brand-800 text-2xl leading-none w-8 h-8 rounded-full hover:bg-brand-200 transition">&times;</button>
                </div>
                <div className="p-6">
                    <p className="text-sm text-brand-600 mb-4">
                        Please enter your OpenAI API key to use the features.
                    </p>
                    <input 
                      type="password" 
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      className="w-full border border-brand-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-accent-main focus:border-accent-main outline-none" 
                      placeholder="sk-proj..." 
                    />
                    <div className="flex justify-end space-x-3 mt-6">
                        <button onClick={() => setShowApiKeyModal(false)} className="px-4 py-2 text-sm font-medium text-brand-600 bg-white border border-brand-300 rounded-lg">Cancel</button>
                        <button onClick={() => saveApiKey(apiKey)} className="px-4 py-2 text-sm font-medium text-white bg-accent-main rounded-lg shadow-sm">Save Key</button>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
}
