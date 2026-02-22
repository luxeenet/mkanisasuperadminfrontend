
import {
  Users,
  CreditCard,
  MessageSquare,
  TrendingUp,
  LayoutDashboard,
  Settings,
  Bell,
  Search,
  ChevronRight,
  UserPlus
} from 'lucide-react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts'

import { useEffect, useState } from 'react'

const data = [
  { name: 'Jan', members: 400, sadaka: 2400 },
  { name: 'Feb', members: 450, sadaka: 3000 },
  { name: 'Mar', members: 600, sadaka: 5000 },
  { name: 'Apr', members: 800, sadaka: 4500 },
  { name: 'May', members: 950, sadaka: 6200 },
  { name: 'Jun', members: 1100, sadaka: 8000 },
]

function App() {
  const [tenantName] = useState(localStorage.getItem('churchName') || 'Your Church Portal')

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const tenantId = urlParams.get('tenantId')

    if (tenantId) {
      localStorage.setItem('tenantId', tenantId)
      // Optionally fetch church details from backend if we had a dedicated endpoint
      // For now, it's enough to store the ID
      console.log('Tenant identified:', tenantId)
    }
  }, [])

  return (
    <div className="flex h-screen bg-[#f8fafc]">
      {/* Sidebar */}
      <aside className="w-64 bg-church-900 text-white flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <div className="w-8 h-8 bg-church-accent rounded-lg flex items-center justify-center text-church-900">M</div>
            M-KANISA
          </h1>
        </div>

        <nav className="flex-1 px-4 space-y-2 py-4">
          <SidebarItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
          <SidebarItem icon={<Users size={20} />} label="Members" />
          <SidebarItem icon={<CreditCard size={20} />} label="Finance" />
          <SidebarItem icon={<MessageSquare size={20} />} label="Bulk SMS" />
          <SidebarItem icon={<Settings size={20} />} label="Settings" />
        </nav>

        <div className="p-4 border-t border-church-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-church-700 flex items-center justify-center font-bold">JD</div>
            <div>
              <p className="text-sm font-medium">John Doe</p>
              <p className="text-xs text-church-400">Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-8 py-6">
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-church-900">{tenantName}</h2>
            <p className="text-slate-500">Welcome to your church portal</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-church-900 transition-colors">
              <Search size={20} />
            </button>
            <button className="p-2 text-slate-400 hover:text-church-900 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="flex items-center gap-2 bg-church-900 text-white px-4 py-2 rounded-lg hover:bg-church-800 transition-all shadow-lg shadow-church-900/10 active:scale-95">
              <UserPlus size={18} />
              Add Member
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard title="Total Members" value="1,280" trend="+12%" icon={<Users className="text-blue-600" />} />
          <StatsCard title="Total Sadaka" value="TZS 12.4M" trend="+8.4%" icon={<TrendingUp className="text-emerald-600" />} />
          <StatsCard title="SMS Usage" value="8,402" trend="+15%" icon={<MessageSquare className="text-purple-600" />} />
          <StatsCard title="Active Plan" value="PREMIUM" trend="Exp. in 12d" icon={<CreditCard className="text-orange-600" />} />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-slate-800">Member Growth</h3>
              <select className="text-sm border-none bg-slate-50 rounded-md py-1 px-2 focus:ring-1 ring-church-accent">
                <option>Last 6 Months</option>
                <option>Last Year</option>
              </select>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorMembers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="members" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorMembers)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-slate-800">Financial Performance</h3>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-xs">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                  <span className="text-slate-500">Income</span>
                </div>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line type="monotone" dataKey="sadaka" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-50 flex justify-between items-center">
            <h3 className="font-bold text-slate-800">Recent Transactions</h3>
            <button className="text-sm text-church-600 font-medium flex items-center gap-1 hover:underline">
              View All <ChevronRight size={16} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-xs text-slate-400 tracking-wider uppercase bg-slate-50">
                  <th className="px-6 py-4">Member</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Date</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-slate-50">
                <TransactionRow name="Aminata Juma" type="Sadaka" amount="50,000" status="Success" date="2 mins ago" />
                <TransactionRow name="John Mndeme" type="Subscription" amount="20,000" status="Success" date="15 mins ago" />
                <TransactionRow name="Sarah Mwita" type="Build Fund" amount="150,000" status="Success" date="1 hour ago" />
                <TransactionRow name="David Lyimo" type="Sadaka" amount="10,000" status="Pending" date="2 hours ago" />
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}

function SidebarItem({ icon, label, active = false }: { icon: any, label: string, active?: boolean }) {
  return (
    <button className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${active ? 'bg-church-accent text-church-900 shadow-lg' : 'text-church-300 hover:bg-church-800 hover:text-white'
      }`}>
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  )
}

function StatsCard({ title, value, trend, icon }: { title: string, value: string, trend: string, icon: any }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group hover:shadow-md transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-slate-50 rounded-xl group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-500'
          }`}>
          {trend}
        </span>
      </div>
      <p className="text-slate-500 text-sm mb-1">{title}</p>
      <h4 className="text-2xl font-bold text-slate-800 tracking-tight">{value}</h4>
    </div>
  )
}

function TransactionRow({ name, type, amount, status, date }: { name: string, type: string, amount: string, status: string, date: string }) {
  return (
    <tr className="hover:bg-slate-50/50 transition-colors">
      <td className="px-6 py-4 font-medium text-slate-800">{name}</td>
      <td className="px-6 py-4 text-slate-500">{type}</td>
      <td className="px-6 py-4 font-bold text-slate-800">TZS {amount}</td>
      <td className="px-6 py-4">
        <span className={`px-2 py-1 rounded-full text-xs font-bold ${status === 'Success' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
          }`}>{status}</span>
      </td>
      <td className="px-6 py-4 text-slate-400">{date}</td>
    </tr>
  )
}

export default App
