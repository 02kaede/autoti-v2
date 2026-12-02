import React from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import { LayoutDashboard, Users, FileText, Package, Settings, LogOut } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Contracts from './pages/Contracts';
import Assets from './pages/Assets';

const SidebarItem = ({ to, icon: Icon, label, active }: { to: string, icon: any, label: string, active?: boolean }) => (
  <Link 
    to={to} 
    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
      active ? 'bg-primary text-white shadow-md' : 'text-secondary hover:bg-slate-200 hover:text-slate-700'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </Link>
);

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-slate-200 p-6 flex flex-col gap-8">
          <div className="flex items-center gap-3 px-2">
            <div className="bg-primary p-2 rounded-lg text-white">
              <Package size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">AutoTI <span className="text-primary">v2</span></h1>
          </div>

          <nav className="flex flex-col gap-2">
            <SidebarItem to="/" icon={LayoutDashboard} label="Dashboard" active />
            <SidebarItem to="/funcionarios" icon={Users} label="Funcionários" />
            <SidebarItem to="/contratos" icon={FileText} label="Contratos" />
            <SidebarItem to="/ativos" icon={Package} label="Ativos" />
          </nav>

          <div className="mt-auto flex flex-col gap-2">
            <SidebarItem to="/settings" icon={Settings} label="Configurações" />
            <button className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg transition-all w-full text-left font-medium">
              <LogOut size={20} />
              <span>Sair</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/funcionarios" element={<Employees />} />
            <Route path="/contratos" element={<Contracts />} />
            <Route path="/ativos" element={<Assets />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
