
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, CheckSquare, Mail, BarChart3, 
  Calendar as CalendarIcon, Settings as SettingsIcon,
  LogOut, Search, Bell, Plus, MoreHorizontal, 
  Paperclip, Users, TrendingUp, Lightbulb, Send, 
  X, Menu, FileText, ChevronRight, Edit3, Briefcase
} from 'lucide-react';
import { Task, Priority, ViewType, ChatMessage, NewsIdea, User } from './types';
import { getGeminiResponse } from './services/geminiService';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const CHART_DATA = [
  { name: 'Jan', value: 30 }, { name: 'Feb', value: 45 }, { name: 'Mar', value: 35 },
  { name: 'Apr', value: 85 }, { name: 'May', value: 60 }, { name: 'Jun', value: 75 },
];

const App: React.FC = () => {
  const [view, setView] = useState<ViewType>('dashboard');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'assistant', content: 'Welcome to G.Take Intelligence. I can analyze your startup ideas, review P&L, or help you validate market trends. What are we building today?', timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [news, setNews] = useState<NewsIdea[]>([]);

  // Simulation of automated daily news fetching via Gemini
  useEffect(() => {
    const fetchNews = async () => {
      const prompt = "Generate 3 short, catchy daily startup ideas or business trends for a dashboard news feed. Format: Title | Category | Short Description.";
      const res = await getGeminiResponse(prompt);
      // Fallback or parsing logic would go here, using mock for stability
      setNews([
        { id: '1', title: 'Decentralized Energy', category: 'Energy', description: 'Peer-to-peer solar grid startups.', timeAgo: 'Just now' },
        { id: '2', title: 'AI Legal Review', category: 'SaaS', description: 'Instant contract analysis for SMEs.', timeAgo: '2h ago' },
        { id: '3', title: 'Sustainable Logistics', category: 'Tech', description: 'EV-only last-mile delivery networks.', timeAgo: '5h ago' }
      ]);
    };
    fetchNews();
  }, []);

  const handleSendMessage = async () => {
    if (!input.trim()) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    const response = await getGeminiResponse(input);
    setMessages(prev => [...prev, { id: (Date.now()+1).toString(), role: 'assistant', content: response || 'Connectivity issue.', timestamp: new Date() }]);
    setIsTyping(false);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#070912]/50">
      {/* Sidebar - Premium Minimalist */}
      <aside className="w-20 lg:w-64 glass-card border-r-0 m-4 rounded-[2.5rem] flex flex-col items-center py-8 z-50">
        <div className="mb-12 flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center glow-blue transition-transform hover:scale-110 cursor-pointer">
            <TrendingUp className="text-white" size={28} />
          </div>
          <span className="hidden lg:block text-2xl font-black tracking-tighter">G.TAKE</span>
        </div>

        <nav className="flex-1 space-y-4 w-full px-4">
          {[
            { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { id: 'tasks', icon: CheckSquare, label: 'Tasks' },
            { id: 'messages', icon: Mail, label: 'Messages' },
            { id: 'activity', icon: BarChart3, label: 'Activity' },
            { id: 'calendar', icon: CalendarIcon, label: 'Calendar' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id as ViewType)}
              className={`flex items-center gap-4 w-full p-4 rounded-2xl transition-all duration-300 group ${
                view === item.id ? 'bg-blue-600 text-white glow-blue' : 'text-slate-500 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={22} />
              <span className="hidden lg:block font-bold text-sm tracking-wide">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-4 w-full px-4 border-t border-white/5 pt-6">
          <button className="flex items-center gap-4 w-full p-4 text-slate-500 hover:text-white transition-colors">
            <SettingsIcon size={22} />
            <span className="hidden lg:block font-bold text-sm">Settings</span>
          </button>
          <button className="flex items-center gap-4 w-full p-4 text-slate-500 hover:text-red-400 transition-colors">
            <LogOut size={22} />
            <span className="hidden lg:block font-bold text-sm">Log out</span>
          </button>
        </div>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 flex flex-col p-4 gap-4 overflow-hidden">
        {/* Topbar */}
        <header className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 uppercase tracking-widest">
            <span className="hover:text-white cursor-pointer">Home</span>
            <ChevronRight size={14} />
            <span className="hover:text-white cursor-pointer">Dashboard</span>
            <ChevronRight size={14} />
            <span className="text-white bg-white/5 px-3 py-1 rounded-full border border-white/10 flex items-center gap-2">
              <CalendarIcon size={12} className="text-blue-500" /> 20 Sep
            </span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-3">
                {[1,2,3].map(i => (
                  <img key={i} src={`https://picsum.photos/40/40?random=${i+10}`} className="w-10 h-10 rounded-full border-2 border-[#070912]" />
                ))}
                <button className="w-10 h-10 rounded-full bg-blue-600 border-2 border-[#070912] flex items-center justify-center text-white font-bold text-lg hover:bg-blue-500">+</button>
              </div>
              <span className="text-xs font-bold text-slate-500 ml-2">Add member</span>
            </div>
            <Search size={20} className="text-slate-500 cursor-pointer hover:text-white" />
            <div className="relative cursor-pointer group">
              <Bell size={20} className="text-slate-500 group-hover:text-white" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full glow-blue" />
            </div>
            <img src="https://picsum.photos/40/40?random=50" className="w-10 h-10 rounded-full object-cover border-2 border-white/10" />
          </div>
        </header>

        {/* Dynamic Content Grid */}
        <div className="flex-1 grid grid-cols-12 gap-6 overflow-y-auto pr-2 custom-scrollbar">
          
          {/* Dashboard Left: AI & Tasks */}
          <div className="col-span-12 xl:col-span-8 space-y-6">
            <div className="py-4">
              <h1 className="text-5xl font-extrabold tracking-tighter mb-4">Make Things Simple !</h1>
              <p className="text-slate-400 font-medium max-w-xl">Management and planning in a simple and attractive style will bring you success.</p>
            </div>

            <div className="flex items-center gap-4">
              <span className="bg-green-500/20 text-green-400 border border-green-500/30 px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" /> To do
              </span>
              <span className="bg-white/5 border border-white/10 px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-2">Work <X size={14}/></span>
              <span className="bg-white/5 border border-white/10 px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-2">High priority <ChevronRight className="rotate-90" size={14}/></span>
              <button className="ml-auto bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold text-sm glow-blue hover:bg-blue-500 transition-all transform hover:-translate-y-1">New task</button>
            </div>

            {/* AI Bot Center Section */}
            <div className="glass-card rounded-[3rem] p-8 flex flex-col h-[400px]">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600/20 rounded-2xl flex items-center justify-center text-blue-500">
                    <Lightbulb size={24} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">G.Take AI Advisor</h2>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Real-time Business Analysis</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 glass-card rounded-xl hover:bg-white/10"><Paperclip size={18}/></button>
                  <button className="p-2 glass-card rounded-xl hover:bg-white/10"><Edit3 size={18}/></button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto space-y-4 mb-6 pr-2">
                {messages.map(m => (
                  <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-4 rounded-3xl text-sm leading-relaxed ${
                      m.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'glass-card text-slate-200 rounded-tl-none'
                    }`}>
                      {m.content}
                    </div>
                  </div>
                ))}
                {isTyping && <div className="text-xs text-blue-400 font-bold animate-pulse">Consulting market data...</div>}
              </div>

              <div className="relative">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Paste your startup idea or ask for a budget analysis..." 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-14 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button 
                  onClick={handleSendMessage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-blue-600 p-2.5 rounded-xl hover:bg-blue-500 transition-colors"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>

            {/* Highlighted Tasks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-8">
              <div className="glass-card active-glow p-8 rounded-[3rem] border-blue-500/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 text-blue-500 opacity-20"><Briefcase size={60} /></div>
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-2 bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 glow-blue animate-pulse" /> Today
                  </div>
                  <div className="flex gap-2">
                    <button className="text-slate-500 hover:text-white"><Bell size={18}/></button>
                    <button className="text-slate-500 hover:text-white"><MoreHorizontal size={18}/></button>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3">Design System</h3>
                <p className="text-slate-400 text-sm mb-8 leading-relaxed">Scaling reusable components for the upcoming enterprise dashboard release.</p>
                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                  <div className="flex -space-x-2">
                    {[4,5].map(i => <img key={i} src={`https://picsum.photos/32/32?random=${i}`} className="w-8 h-8 rounded-full border-2 border-slate-900" />)}
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-bold text-slate-500 border-2 border-slate-900">+8 People</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-24 h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 progress-striped glow-blue" style={{ width: '70%' }} />
                    </div>
                    <span className="text-sm font-black text-blue-500">%70</span>
                  </div>
                </div>
              </div>

              <div className="glass-card p-8 rounded-[3rem] hover:border-white/20 transition-all cursor-pointer">
                <div className="flex justify-between items-start mb-6">
                   <div className="flex items-center gap-2 bg-white/5 text-slate-500 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-500" /> Today
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3">Sales Strategy</h3>
                <p className="text-slate-400 text-sm mb-8">Reviewing monthly performance and projecting next quarter targets.</p>
                <div className="flex items-center justify-between pt-6 border-t border-white/5 text-xs font-bold text-slate-500">
                  <div className="flex items-center gap-2"><CalendarIcon size={14}/> 11:00 AM - 01:00 PM</div>
                  <div className="flex items-center gap-2"><Users size={14}/> Sales Team</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Daily News & Widgets */}
          <div className="col-span-12 xl:col-span-4 space-y-6">
            {/* Daily Intelligence News */}
            <div className="glass-card rounded-[2.5rem] p-6">
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-bold text-lg">Market Intelligence</h4>
                <div className="w-8 h-8 bg-blue-600/10 text-blue-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-600/20"><TrendingUp size={16}/></div>
              </div>
              <div className="space-y-4">
                {news.map(item => (
                  <div key={item.id} className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] uppercase font-black text-blue-500 tracking-tighter">{item.category}</span>
                      <span className="text-[10px] text-slate-500">{item.timeAgo}</span>
                    </div>
                    <h5 className="font-bold text-sm mb-1 group-hover:text-blue-400 transition-colors">{item.title}</h5>
                    <p className="text-xs text-slate-400 line-clamp-2">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Today Note */}
            <div className="glass-card rounded-[2.5rem] p-6 relative overflow-hidden bg-gradient-to-br from-blue-600/10 to-transparent">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-600/10 blur-3xl rounded-full" />
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold">Today Note</h4>
                <button className="p-2 glass-card rounded-xl hover:bg-white/10"><Edit3 size={16}/></button>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed italic mb-6">"Identify the bottlenecks in the supply chain module before Friday's investor call." 🎯</p>
              <button className="w-full bg-blue-600/20 border border-blue-500/20 text-blue-400 py-3 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-blue-600/30 transition-all">
                <CheckSquare size={16}/> I'm on it
              </button>
            </div>

            {/* Files Widget */}
            <div className="glass-card rounded-[2.5rem] p-6">
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-bold">My Files</h4>
                <button className="text-slate-500 hover:text-white"><MoreHorizontal/></button>
              </div>
              <div className="flex flex-col items-center justify-center py-6 bg-white/5 rounded-3xl border border-dashed border-white/10 mb-6">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-4"><FileText className="text-slate-500" /></div>
                <p className="text-xs text-slate-500 font-bold">No files uploaded yet</p>
              </div>
              <button className="w-full py-3 rounded-2xl border border-white/10 text-xs font-bold hover:bg-white/5 flex items-center justify-center gap-2">
                <Plus size={16}/> Add file
              </button>
            </div>

            {/* Activity Chart */}
            <div className="glass-card rounded-[2.5rem] p-6">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h4 className="font-bold">Team Activity</h4>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">13 Tasks Completed 👏</p>
                </div>
                <button className="bg-blue-600 p-2 rounded-xl text-white glow-blue"><TrendingUp size={16} /></button>
              </div>
              <div className="h-32 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={CHART_DATA}>
                    <defs>
                      <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="value" stroke="#3b82f6" fillOpacity={1} fill="url(#colorVal)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
