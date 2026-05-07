/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, 
  LayoutDashboard, 
  MessageSquare, 
  CreditCard, 
  Code2, 
  Settings, 
  MapPin, 
  TrendingUp, 
  Clock, 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle,
  Database,
  Webhook,
  Smartphone,
  Send,
  UserCheck,
  MoreVertical,
  Search,
  Bell,
  Menu,
  X,
  Sprout,
  Scale,
  Zap,
  ShieldCheck,
  Mail,
  Lock,
  ChevronLeft
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie,
  Cell
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { PRODUCERS, CENTERS, MOCK_DELIVERIES, MOCK_PAYMENTS, SCHEMA_DOCS, API_ENDPOINTS } from './constants';
import { Producer, DeliveryRecord, WebhookEvent } from './types';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const SidebarItem = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
      active 
        ? "bg-slate-900 text-white shadow-lg" 
        : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
    )}
  >
    <Icon className={cn("w-5 h-5", active ? "text-emerald-400" : "group-hover:text-emerald-500")} />
    <span className="font-medium">{label}</span>
    {active && <motion.div layoutId="active-pill" className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400" />}
  </button>
);

const Card = ({ children, title, subtitle, className }: { children: React.ReactNode, title?: string, subtitle?: string, className?: string }) => (
  <div className={cn("bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow", className)}>
    {(title || subtitle) && (
      <div className="px-6 py-4 border-bottom border-slate-100 bg-slate-50/50">
        {title && <h3 className="font-semibold text-slate-800 tracking-tight">{title}</h3>}
        {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
      </div>
    )}
    <div className="p-6">
      {children}
    </div>
  </div>
);

const StatCard = ({ label, value, trend, icon: Icon, color }: { label: string, value: string, trend?: string, icon: any, color: string }) => (
  <Card className="hover:border-emerald-200 group">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
        {trend && (
          <p className={cn("text-xs mt-2 flex items-center gap-1", trend.startsWith('+') ? "text-emerald-600" : "text-rose-600")}>
            <TrendingUp className="w-3 h-3" />
            {trend} from last log
          </p>
        )}
      </div>
      <div className={cn("p-2 rounded-lg", color)}>
        <Icon className="w-5 h-5 text-white" />
      </div>
    </div>
  </Card>
);

// --- WhatsApp Phone Mockup ---

const WhatsAppSimulator = ({ onMessageSent }: { onMessageSent: (msg: string) => void }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Habari! Karibu FarmFlow. Send the Weight in KG (e.g. '45.5') to log a harvest delivery.", sender: 'bot', time: '08:00' },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsg = { id: Date.now(), text: input, sender: 'user', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    onMessageSent(input);

    // Simulate Bot Response
    setIsTyping(true);
    setTimeout(() => {
      let reply = "I didn't quite understand that. Please send just the weight number (e.g. 10.5).";
      if (!isNaN(parseFloat(input))) {
        reply = `Weight of ${input}kg logged for Samuel Gichuru. 📍 Location verified: Othaya Factory. Your estimated payout: KES ${Math.floor(parseFloat(input) * 80)}. View your statement? Reply 'YES'.`;
      }
      
      setMessages(prev => [...prev, { id: Date.now() + 1, text: reply, sender: 'bot', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="relative w-[300px] h-[600px] mx-auto bg-slate-900 rounded-[40px] border-[8px] border-slate-800 shadow-2xl overflow-hidden flex flex-col">
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-20"></div>
      
      {/* WhatsApp Header */}
      <div className="pt-8 pb-3 px-4 bg-[#075E54] text-white flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 font-bold text-xs uppercase">
          FF
        </div>
        <div>
          <h4 className="text-sm font-bold">FarmFlow Assistant</h4>
          <p className="text-[10px] opacity-80">online</p>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-3 bg-[#E5DDD5] space-y-3 custom-scrollbar">
        {messages.map((m) => (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            key={m.id} 
            className={cn(
              "max-w-[85%] p-2 rounded-lg text-xs shadow-sm relative",
              m.sender === 'user' ? "ml-auto bg-[#DCF8C6]" : "mr-auto bg-white"
            )}
          >
            {m.text}
            <span className="block text-[8px] text-slate-400 mt-1 text-right">{m.time}</span>
          </motion.div>
        ))}
        {isTyping && (
          <div className="bg-white p-2 rounded-lg text-xs shadow-sm w-12 flex gap-1 items-center justify-center">
            <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce"></span>
            <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
            <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-2 bg-slate-100 flex items-center gap-2">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Log weight..." 
          className="flex-1 bg-white border-none rounded-full px-4 py-2 text-sm focus:ring-1 focus:ring-[#075E54] outline-none"
        />
        <button 
          onClick={handleSend}
          className="w-10 h-10 rounded-full bg-[#075E54] flex items-center justify-center text-white active:scale-95 transition-transform"
        >
          <Send className="w-4 h-4 translate-x-0.5" />
        </button>
      </div>
    </div>
  );
};

// --- Views ---

const DashboardView = () => {
  const chartData = [
    { name: 'Mon', weight: 145 },
    { name: 'Tue', weight: 212 },
    { name: 'Wed', weight: 198 },
    { name: 'Thu', weight: 261 },
    { name: 'Fri', weight: 235 },
    { name: 'Sat', weight: 132 },
    { name: 'Sun', weight: 42 },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Farmers" value="1,842" trend="+8%" icon={Users} color="bg-emerald-600" />
        <StatCard label="Collection Centers" value="14" trend="+2" icon={MapPin} color="bg-slate-800" />
        <StatCard label="Today's Harvest" value="2,410 KG" trend="+15%" icon={Scale} color="bg-blue-600" />
        <StatCard label="Pending Payouts" value="KES 1.2M" trend="-5%" icon={CreditCard} color="bg-orange-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Harvest Trends" subtitle="Daily produce collection volume (KG)" className="lg:col-span-2 h-[400px]">
          <div className="h-[300px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="weight" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Produce Distribution" subtitle="Composition by category">
          <div className="h-[300px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'Coffee', value: 55 },
                    { name: 'Tea', value: 25 },
                    { name: 'Dairy', value: 20 },
                  ]}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  <Cell fill="#10b981" />
                  <Cell fill="#1e293b" />
                  <Cell fill="#f97316" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap justify-center gap-4 mt-2">
               {[
                 { label: 'Coffee', color: 'bg-emerald-500' },
                 { label: 'Tea', color: 'bg-slate-800' },
                 { label: 'Dairy', color: 'bg-orange-500' }
               ].map(i => (
                 <div key={i.label} className="flex items-center gap-1.5">
                   <div className={cn("w-2 h-2 rounded-full", i.color)} />
                   <span className="text-[10px] font-medium text-slate-500">{i.label}</span>
                 </div>
               ))}
            </div>
          </div>
        </Card>
      </div>

      <Card title="Live Harvest Logs" subtitle="Incoming weigh-in events via WhatsApp Webhooks">
        <div className="space-y-4 mt-4">
          {MOCK_DELIVERIES.map((log) => (
            <div key={log.id} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0 group">
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center bg-emerald-100 text-emerald-600"
                )}>
                  <Scale className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 group-hover:text-emerald-600 transition-colors">{log.producerName}</h4>
                  <p className="text-xs text-slate-500 flex items-center gap-1 font-mono italic">
                    Grade {log.grade} • {log.weight} KG
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 px-2 py-1 rounded">
                   <Webhook className="w-3 h-3" /> WhatsApp Payload
                </span>
                <p className="text-xs text-slate-400 mt-1 font-mono">
                  {new Date(log.timestamp).toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

const ProducerListView = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filtered = useMemo(() => 
    PRODUCERS.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.category.toLowerCase().includes(searchTerm.toLowerCase())),
    [searchTerm]
  );

  return (
    <Card className="h-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Producer Directory</h2>
          <p className="text-sm text-slate-500">Manage farmer profiles and collection status</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search producers..." 
            className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-100 outline-none w-full md:w-64"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-100 italic text-[11px] text-slate-400 uppercase tracking-widest">
              <th className="pb-4 font-semibold px-2">Producer</th>
              <th className="pb-4 font-semibold">Category</th>
              <th className="pb-4 font-semibold">Assigned Center</th>
              <th className="pb-4 font-semibold">Status</th>
              <th className="pb-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filtered.map((producer) => (
              <tr key={producer.id} className="group hover:bg-slate-50/50 transition-colors">
                <td className="py-4 px-2">
                  <div className="flex items-center gap-3">
                    <img src={producer.avatar} alt={producer.name} className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">{producer.name}</h4>
                      <p className="text-[10px] text-slate-500 font-mono tracking-tighter">{producer.phone}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4">
                  <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded italic">
                    {producer.category}
                  </span>
                </td>
                <td className="py-4">
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-slate-800">{CENTERS.find(c => c.id === producer.centerId)?.name}</span>
                    <span className="text-[10px] text-slate-400 italic">{CENTERS.find(c => c.id === producer.centerId)?.county} County</span>
                  </div>
                </td>
                <td className="py-4">
                  <div className="flex items-center gap-1.5">
                    <div className={cn(
                      "w-1.5 h-1.5 rounded-full animate-pulse",
                      producer.status === 'active' ? "bg-emerald-500" : "bg-red-500"
                    )} />
                    <span className={cn(
                      "text-[10px] font-bold uppercase",
                      producer.status === 'active' ? "text-emerald-600" : "text-red-600"
                    )}>{producer.status}</span>
                  </div>
                </td>
                <td className="py-4 text-right">
                  <button className="p-2 text-slate-400 hover:text-emerald-600 transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

const DeveloperDocsView = () => {
  const [activeCode, setActiveCode] = useState('webhook');

  const snippets: Record<string, string> = {
    webhook: `// WhatsApp Weigh-in Handler (Express/Node.js)
app.post('/api/v1/webhooks/whatsapp', async (req, res) => {
  const { Body, From } = req.body;
  const producer = await db.producers.findFirst({ 
    where: { phone: From } 
  });

  if (!producer) return res.status(404).json({ error: 'Producer identity unknown' });

  // Parsing weight from message body
  const weight = parseFloat(Body);
  if (!isNaN(weight)) {
    const delivery = await db.deliveries.create({
      data: { 
        producerId: producer.id, 
        weight_kg: weight,
        category: producer.category,
        timestamp: new Date()
      }
    });
    
    await twilio.messages.create({
      body: \`Weight of \${weight}kg received. Batch ref: \${delivery.id}. Payout pending.\`,
      from: 'whatsapp:+14155238886',
      to: From
    });
  }

  res.status(200).send('Event Received');
});`,
    payments: `// M-Pesa B2C Disbursement Logic
export async function processWeeklySettlement(producerId: string) {
  const pendingDeliveries = await db.deliveries.findMany({ 
    where: { producerId, paymentStatus: 'PENDING' } 
  });

  const totalAmount = pendingDeliveries.reduce((acc, d) => acc + (d.weight * PRICE_RATE), 0);
  
  const mpesaResponse = await mpesa.b2c({
    Amount: totalAmount,
    PartyB: producer.phone,
    Remarks: "Weekly Harvest Settlement",
    Occasion: "FarmFlow Payment"
  });

  await db.payments.create({
    data: { 
      producerId, 
      amount: totalAmount, 
      transactionRef: mpesaResponse.TransactionID 
    }
  });
}`
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 pb-20">
      <div className="space-y-6">
        <Card title="Logistics API Endpoints" subtitle="Webhooks for weighing scales and sensors" className="border-l-4 border-l-emerald-600">
           <div className="space-y-3 mt-4">
             {API_ENDPOINTS.map(ep => (
               <div key={ep.path} className="p-3 bg-slate-900 rounded-lg group">
                 <div className="flex items-center gap-2 mb-1">
                   <span className={cn(
                     "text-[10px] font-bold px-1.5 py-0.5 rounded",
                     ep.method === 'POST' ? "bg-emerald-500/20 text-emerald-400" : "bg-blue-500/20 text-blue-400"
                   )}>{ep.method}</span>
                   <code className="text-xs text-slate-300 font-mono tracking-tight">{ep.path}</code>
                 </div>
                 <p className="text-[10px] text-slate-500 group-hover:text-slate-400 transition-colors">{ep.description}</p>
               </div>
             ))}
           </div>
        </Card>

        <Card title="Implementation Hub" subtitle="Ready-to-deploy logic snippets" className="border-l-4 border-l-purple-600">
          <div className="flex gap-2 mb-4">
            {Object.keys(snippets).map(key => (
              <button 
                key={key}
                onClick={() => setActiveCode(key)}
                className={cn(
                  "px-3 py-1 text-[10px] font-bold uppercase rounded transition-colors",
                  activeCode === key ? "bg-purple-600 text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                )}
              >
                {key}.ts
              </button>
            ))}
          </div>
          <div className="relative">
            <pre className="p-4 bg-slate-900 rounded-lg text-[10px] font-mono text-emerald-300 overflow-x-auto h-[300px] leading-relaxed custom-scrollbar">
              {snippets[activeCode]}
            </pre>
            <div className="absolute top-2 right-2 px-2 py-1 bg-slate-800 rounded text-[8px] text-slate-500 font-bold uppercase">Typescript / Backend</div>
          </div>
        </Card>

        <Card title="Database Schema" subtitle="Relational models for agri-logistics" className="border-l-4 border-l-slate-800">
           <div className="space-y-4 mt-4">
             {SCHEMA_DOCS.map(doc => (
               <div key={doc.table} className="relative overflow-hidden">
                 <div className="flex items-center gap-2 mb-2">
                   <Database className="w-3.5 h-3.5 text-slate-400" />
                   <h4 className="text-sm font-bold text-slate-800 font-mono">{doc.table}</h4>
                 </div>
                 <div className="flex flex-wrap gap-1.5">
                    {doc.fields.map(f => (
                      <span key={f} className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-500 rounded-md font-mono border border-slate-200">
                        {f}
                      </span>
                    ))}
                 </div>
                 <p className="text-[10px] text-slate-400 mt-2 italic px-1">{doc.description}</p>
               </div>
             ))}
           </div>
        </Card>
      </div>

      <div className="space-y-6">
        <Card title="Operational Health" subtitle="Messaging and IoT latency metrics">
          <div className="space-y-6 mt-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold">WhatsApp Payload Proxy</h4>
                  <p className="text-[10px] text-slate-500">Processing 850 events/hr</p>
                </div>
              </div>
              <span className="text-[10px] font-mono text-emerald-600">ONLINE - 12ms</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold">M-Pesa B2C Gateway</h4>
                  <p className="text-[10px] text-slate-500">Disbursement service active</p>
                </div>
              </div>
              <span className="text-[10px] font-mono text-emerald-600">ONLINE - 85ms</span>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
               <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
                 <AlertCircle className="w-3 h-3" /> External Events
               </h4>
               <div className="p-3 bg-red-50 rounded-lg border border-red-100">
                 <div className="flex justify-between items-start mb-1">
                   <p className="text-[10px] font-bold text-red-700">MPESA_API_TIMEOUT</p>
                   <span className="text-[8px] font-mono text-red-400">45 mins ago</span>
                 </div>
                 <p className="text-[10px] text-red-600 opacity-80 leading-relaxed">
                   Daraja endpoint timed out during callback. Automatic retry scheduled in 60s.
                 </p>
               </div>
            </div>
          </div>
        </Card>

        <Card title="Infrastructure Flow" className="bg-slate-950 text-white border-0 shadow-xl overflow-visible relative">
           <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
           <div className="space-y-6 py-4">
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-xl bg-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-950">
                  <Smartphone className="w-6 h-6" />
                </div>
                <p className="text-[10px] font-bold tracking-widest uppercase text-emerald-400">Farmer Interaction</p>
              </div>

              <div className="flex justify-center py-2 h-12">
                 <div className="w-[1px] h-full bg-gradient-to-b from-emerald-600 to-blue-500" />
              </div>

              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                  <Webhook className="w-6 h-6 text-blue-500" />
                </div>
                <p className="text-[10px] font-bold tracking-widest uppercase text-blue-500">Node Dispatcher / Webhooks</p>
              </div>

              <div className="flex justify-center py-2 h-12">
                 <div className="w-[1px] h-full bg-gradient-to-b from-blue-500 to-slate-800" />
              </div>

              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                  <Database className="w-6 h-6 text-slate-300" />
                </div>
                <p className="text-[10px] font-bold tracking-widest uppercase text-slate-400">PostgreSQL / Redis</p>
              </div>
           </div>
        </Card>
      </div>
    </div>
  );
};

// --- Main Layout ---

const LandingPage = ({ onEnter }: { onEnter: () => void }) => (
  <div className="min-h-screen bg-white">
    {/* Navigation */}
    <nav className="flex items-center justify-between px-6 py-4 md:px-12 border-b border-slate-100">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
          <Sprout className="w-5 h-5" />
        </div>
        <span className="font-black text-xl tracking-tight uppercase">FarmFlow</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-500">
        <a href="#cooperatives" className="hover:text-emerald-600 transition-colors">Cooperatives</a>
        <a href="#logistics" className="hover:text-emerald-600 transition-colors">Logistics</a>
        <a href="#api" className="hover:text-emerald-600 transition-colors">API Documentation</a>
      </div>
      <button 
        onClick={onEnter}
        className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-slate-800 transition-all"
      >
        Portal Login
      </button>
    </nav>

    {/* Hero Section */}
    <section id="cooperatives" className="px-6 py-20 md:py-32 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-8"
      >
        <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
           Powering Kenya's Supply Chain
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight text-balance">
          Agri-Logistics, <span className="text-emerald-600">via WhatsApp.</span>
        </h1>
        <p className="text-xl text-slate-500 leading-relaxed max-w-lg">
          Transform your cooperative's collection process. Log weights, grade quality, and trigger M-Pesa payments instantly through WhatsApp.
        </p>
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={onEnter}
            className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 shadow-xl shadow-emerald-200 transition-all active:scale-95 flex items-center gap-2"
          >
            Explore Platform <ChevronRight className="w-5 h-5" />
          </button>
          <div className="flex -space-x-3">
             {[
               'https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=100&h=100&fit=crop&crop=face',
               'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=100&h=100&fit=crop&crop=face',
               'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?w=100&h=100&fit=crop&crop=face',
               'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=100&h=100&fit=crop&crop=face',
             ].map((src, i) => (
               <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-slate-200 overflow-hidden">
                 <img src={src} alt="cooperative member" className="w-full h-full object-cover" />
               </div>
             ))}
             <div className="pl-6 pt-3">
                <p className="text-xs font-bold text-slate-900">Serving 50+ Cooperatives</p>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-2 h-2 bg-emerald-500 rounded-full" />)}
                </div>
             </div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative"
      >
        <div className="absolute inset-0 bg-emerald-600/5 blur-[120px] rounded-full" />
        <div className="relative bg-white border border-slate-200 rounded-[32px] p-4 shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?q=80&w=2070&auto=format&fit=crop" 
            alt="Smallholder Farmer" 
            className="w-full h-[400px] object-cover rounded-[24px]"
          />
          <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-xs">
            <div className="flex gap-2 mb-4">
               <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center text-white">
                 <Scale className="w-6 h-6" />
               </div>
               <div>
                  <p className="text-xs font-bold text-slate-900">M-Pesa Ready</p>
                  <p className="text-[10px] text-slate-400 font-mono tracking-tighter">settlement://processed-44k</p>
               </div>
            </div>
            <p className="text-sm font-medium text-slate-600 leading-relaxed italic">
              "Weight of 42.5kg logged! Producer paid KES 3,400 via B2C API."
            </p>
          </div>
        </div>
      </motion.div>
    </section>

    {/* Features */}
    <section id="logistics" className="bg-slate-50 py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto space-y-20">
         <div className="text-center space-y-4">
           <h2 className="text-3xl font-black text-slate-900 tracking-tight">Built for decentralized logistics</h2>
           <p className="text-slate-500 max-w-xl mx-auto">Digitize your agricultural supply chain without the cost of rugged hardware. Use the devices your agents already have.</p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: MessageSquare, title: 'No App Required', desc: 'Collection agents log weights via WhatsApp. Works on any feature phone or smartphone.' },
              { icon: ShieldCheck, title: 'Quality Assurance', desc: 'Mandatory photo grading and GPS tagging ensures you know exactly where the produce came from.' },
              { icon: Zap, title: 'Instant Settlement', desc: 'Payout farmers the moment collection is verified. Build trust and loyalty in your cooperative.' },
            ].map((f, i) => (
              <div key={i}>
                <Card className="hover:scale-[1.02] transition-transform h-full">
                  <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mb-6">
                    <f.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
                </Card>
              </div>
            ))}
         </div>
      </div>
    </section>

    {/* API Preview */}
    <section id="api" className="py-24 px-6 md:px-12 bg-white max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600">
            <Code2 className="w-6 h-6" />
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">API-First Infrastructure</h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            Integration shouldn't be an afterthought. FarmFlow provides a robust suite of webhooks and REST endpoints to sync harvest data directly with your ERP, finance, or inventory systems.
          </p>
          <ul className="space-y-4">
            {[
              "Real-time weighing scale webhooks",
              "M-Pesa B2C disbursement automation",
              "PDF statement generation engine"
            ].map(item => (
              <li key={item} className="flex items-center gap-3 text-slate-600 font-medium">
                <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <CheckCircle2 className="w-3 h-3" />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-slate-900 rounded-[32px] p-6 shadow-2xl overflow-hidden relative group">
           <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-3xl rounded-full" />
           <pre className="text-[10px] font-mono text-emerald-300 leading-relaxed">
{`// POST /api/v1/harvest/log
{
  "producer_id": "P-8821",
  "weight_kg": 45.5,
  "center_id": "C-Othaya",
  "timestamp": "2026-05-07T05:47:17Z",
  "signature": "hmac_sha256_v1..."
}

// Response
{
  "status": "ACCEPTED",
  "batch_ref": "B-9128",
  "payout_estimate": 3640.00
}`}
           </pre>
        </div>
      </div>
    </section>

    <footer className="py-24 border-t border-slate-100 text-center">
       <div className="flex items-center justify-center gap-2 mb-4 opacity-50">
          <div className="w-6 h-6 bg-emerald-400 rounded flex items-center justify-center text-white">
            <Sprout className="w-4 h-4" />
          </div>
          <span className="font-bold text-slate-400 uppercase">FarmFlow</span>
       </div>
       <p className="text-xs text-slate-400 font-medium">© 2026 FarmFlow Logistics. Empowering cooperatives across East Africa.</p>
    </footer>
  </div>
);

const LoginPage = ({ onLogin, onBack }: { onLogin: () => void, onBack: () => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate authentication
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        <div className="bg-white rounded-[32px] p-8 md:p-12 shadow-2xl shadow-emerald-100 border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-emerald-600" />
          
          <div className="flex flex-col items-center mb-10">
            <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-100 mb-6">
              <Sprout className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight uppercase mb-2">Portal Login</h1>
            <p className="text-sm text-slate-500 text-center font-medium">Logistics & Settlement Console</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Work Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@cooperative.com"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:ring-2 focus:ring-emerald-100 focus:bg-white outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:ring-2 focus:ring-emerald-100 focus:bg-white outline-none transition-all"
                />
              </div>
            </div>

            <div className="flex items-center justify-between px-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-200 text-emerald-600 focus:ring-emerald-500" />
                <span className="text-xs text-slate-500 group-hover:text-slate-700 transition-colors">Remember me</span>
              </label>
              <button type="button" className="text-xs font-bold text-emerald-600 hover:text-emerald-700">Forgot?</button>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-lg hover:bg-slate-800 transition-colors shadow-xl flex items-center justify-center gap-3 disabled:opacity-70"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>Sign In <ChevronRight className="w-5 h-5" /></>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-50 text-center">
            <p className="text-xs text-slate-400 leading-relaxed px-4">
              Access is restricted to onboarded partners. Contact technical support to request credentials.
            </p>
          </div>
        </div>

        <button 
          onClick={onBack}
          className="mt-8 mx-auto flex items-center gap-2 text-slate-400 hover:text-slate-600 font-bold text-sm transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Back to website
        </button>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [view, setView] = useState<'landing' | 'login' | 'app'>('landing');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'farmers' | 'whatsapp' | 'backend'>('dashboard');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [webhookLogs, setWebhookLogs] = useState<WebhookEvent[]>([]);
  const [processingPayouts, setProcessingPayouts] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const startPayoutProcess = () => {
    setProcessingPayouts(true);
    setTimeout(() => {
      setProcessingPayouts(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 2000);
  };

  const handleSimulatedMessage = (msg: string) => {
    // Add incoming message log
    const incomingLog: WebhookEvent = {
       id: Math.random().toString(36).substr(2, 9),
       type: 'WEIGHT_LOG',
       payload: { body: msg, from: '+254711000111' },
       timestamp: new Date().toISOString()
    };
    setWebhookLogs(prev => [incomingLog, ...prev].slice(0, 10));

    // Simulate database lookup log
    setTimeout(() => {
      setWebhookLogs(prev => [{
        id: Math.random().toString(36).substr(2, 9),
        type: 'PAYMENT_PROCESSED',
        payload: { table: 'deliveries', action: 'CREATE', weight: msg },
        timestamp: new Date().toISOString()
      }, ...prev].slice(0, 10));
    }, 800);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView />;
      case 'farmers': return <ProducerListView />;
      case 'whatsapp': return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
           <div className="space-y-6">
              <Card title="Interactive WhatsApp Lab" subtitle="Test the FarmFlow collection bot in real-time">
                <p className="text-sm text-slate-500 mb-6 font-medium text-balance">
                  Experience how your field agents log harvest weights. The backend processes the string, validates the farmer's ID, and triggers the weighing webhook.
                </p>
                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 mb-6">
                  <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-widest mb-2 flex items-center gap-2 text-balance">
                    <AlertCircle className="w-3 h-3" /> Agent Protocol
                  </h4>
                  <ul className="text-xs text-emerald-700 space-y-1.5 ml-4 list-disc">
                    <li>Type a number (e.g. 10.5) to log weight</li>
                    <li>The bot verifies location via GPS metadata (simulated)</li>
                    <li>Weights over 100kg trigger a Quality Audit alert</li>
                  </ul>
                </div>
                <WhatsAppSimulator onMessageSent={handleSimulatedMessage} />
              </Card>
           </div>
           
           <Card title="Messaging Webhook Stream" subtitle="Raw event data processing logs">
              <div className="space-y-3 font-mono">
                {webhookLogs.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-slate-300">
                    <Webhook className="w-12 h-12 mb-3 opacity-20" />
                    <p className="text-xs uppercase font-bold tracking-widest">Awaiting interaction...</p>
                  </div>
                ) : (
                  webhookLogs.map(log => (
                    <motion.div 
                      key={log.id} 
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      className="p-3 bg-slate-900 rounded border border-slate-800 text-[10px]"
                    >
                      <div className="flex justify-between mb-2">
                        <span className={cn(
                          "px-1.5 py-0.5 rounded font-black",
                          log.type === 'WEIGHT_LOG' ? "bg-emerald-500/20 text-emerald-400" : "bg-blue-500/20 text-blue-400"
                        )}>{log.type}</span>
                        <span className="text-slate-500">{new Date(log.timestamp).toLocaleTimeString()}</span>
                      </div>
                      <pre className="text-blue-300 break-all whitespace-pre-wrap">{JSON.stringify(log.payload, null, 2)}</pre>
                    </motion.div>
                  ))
                )}
              </div>
           </Card>
        </div>
      );
      case 'backend': return <DeveloperDocsView />;
      default: return <DashboardView />;
    }
  };

  if (view === 'landing') return <LandingPage onEnter={() => setView('login')} />;
  if (view === 'login') return <LoginPage onLogin={() => setView('app')} onBack={() => setView('landing')} />;

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] bg-emerald-600 text-white px-6 py-3 rounded-xl shadow-2xl shadow-emerald-200 flex items-center gap-3 border border-emerald-500"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span className="font-bold text-sm">Payouts successfully synchronized with M-Pesa service.</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-slate-200 p-6 sticky top-0 h-screen">
        <div className="flex items-center gap-3 px-2 mb-10">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-100">
            <Sprout className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-black text-xl tracking-tighter uppercase leading-none">FarmFlow</h1>
            <p className="text-[10px] text-slate-400 font-bold tracking-widest mt-1">LOGISTICS ENGINE</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          <SidebarItem icon={LayoutDashboard} label="Coop Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <SidebarItem icon={Users} label="Producer Records" active={activeTab === 'farmers'} onClick={() => setActiveTab('farmers')} />
          <SidebarItem icon={Smartphone} label="WhatsApp Lab" active={activeTab === 'whatsapp'} onClick={() => setActiveTab('whatsapp')} />
          <SidebarItem icon={Code2} label="Backend Bridge" active={activeTab === 'backend'} onClick={() => setActiveTab('backend')} />
        </nav>

        <div className="mt-auto space-y-4 pt-6">
           <button 
             onClick={startPayoutProcess}
             disabled={processingPayouts}
             className={cn(
               "w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-sm font-black transition-all shadow-xl",
               processingPayouts 
                ? "bg-slate-100 text-slate-400" 
                : "bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-100"
             )}
           >
             {processingPayouts ? (
               <div className="w-5 h-5 border-2 border-slate-300 border-t-slate-500 rounded-full animate-spin" />
             ) : (
               <><CreditCard className="w-5 h-5" /> Sync Payouts</>
             )}
           </button>

           <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Benson" alt="Benson Njau" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Benson Njau</h4>
                  <p className="text-[10px] text-slate-500">Center Manager</p>
                </div>
                <MoreVertical className="w-4 h-4 text-slate-300 ml-auto cursor-pointer" />
              </div>
              <button 
                onClick={() => setView('landing')}
                className="w-full py-2 bg-white text-slate-500 text-[10px] font-bold uppercase tracking-widest rounded-lg border border-slate-200 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-100 transition-colors"
              >
                Sign Out
              </button>
           </div>
        </div>
      </aside>

      {/* Mobile Nav */}
      <div className="lg:hidden bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
           <Sprout className="w-6 h-6 text-emerald-600" />
           <span className="font-black text-lg uppercase tracking-tight">FarmFlow</span>
        </div>
        <button onClick={() => setShowMobileMenu(!showMobileMenu)} className="p-2 text-slate-600">
          {showMobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {showMobileMenu && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-[73px] left-0 right-0 bg-white border-b border-slate-200 z-40 p-4 shadow-xl"
          >
            <nav className="space-y-1">
              <SidebarItem icon={LayoutDashboard} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => { setActiveTab('dashboard'); setShowMobileMenu(false); }} />
              <SidebarItem icon={Users} label="Producers" active={activeTab === 'farmers'} onClick={() => { setActiveTab('farmers'); setShowMobileMenu(false); }} />
              <SidebarItem icon={Smartphone} label="WhatsApp Lab" active={activeTab === 'whatsapp'} onClick={() => { setActiveTab('whatsapp'); setShowMobileMenu(false); }} />
              <SidebarItem icon={Code2} label="Backend Bridge" active={activeTab === 'backend'} onClick={() => { setActiveTab('backend'); setShowMobileMenu(false); }} />
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-12 overflow-y-auto max-w-[1600px] mx-auto w-full">
        <header className="mb-10">
           <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2">
             <div className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse" />
             Live Production Monitor
           </div>
           <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
             {activeTab === 'dashboard' && "Cooperatives Hub"}
             {activeTab === 'farmers' && "Producer Directory"}
             {activeTab === 'whatsapp' && "Logistics Console"}
             {activeTab === 'backend' && "API Strategy Hub"}
           </h1>
           <p className="text-slate-500 mt-2">
             Center ID: {CENTERS[0].id} • Region: Central Kenya
           </p>
        </header>

        <motion.div
           key={activeTab}
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.3 }}
        >
          {renderContent()}
        </motion.div>
      </main>

      <style>{`
        html {
          scroll-behavior: smooth;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@400;700;900&family=JetBrains+Mono:wght@400;700&display=swap');
        :root {
          --font-sans: 'Inter', system-ui, sans-serif;
          --font-display: 'Space Grotesk', sans-serif;
          --font-mono: 'JetBrains Mono', monospace;
        }
        h1, h2, h3 {
          font-family: var(--font-display);
        }
      `}</style>
    </div>
  );
}
