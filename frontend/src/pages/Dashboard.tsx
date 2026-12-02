import React from 'react';
import { Users, FileText, Package, TrendingUp } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color }: { title: string, value: string, icon: any, color: string }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-5">
    <div className={`p-4 rounded-xl ${color} text-white`}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-sm text-secondary font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
    </div>
  </div>
);

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">Bem-vindo, Kaede-sama! ✨</h2>
        <p className="text-secondary">Aqui está o panorama geral do seu parque de TI.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Funcionários" value="124" icon={Users} color="bg-blue-500" />
        <StatCard title="Contratos Ativos" value="12" icon={FileText} color="bg-emerald-500" />
        <StatCard title="Ativos Cadastrados" value="458" icon={Package} color="bg-amber-500" />
        <StatCard title="Eficiência" value="98%" icon={TrendingUp} color="bg-indigo-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Atividades Recentes</h3>
          <div className="flex flex-col gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span className="text-sm font-medium">Novo ativo vinculado ao funcionário #000{i}</span>
                </div>
                <span className="text-xs text-secondary">há 2 horas</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Alertas de Contratos</h3>
          <div className="flex flex-col gap-4">
            <div className="p-4 rounded-lg bg-red-50 border border-red-100 flex justify-between items-center">
              <div>
                <p className="text-sm font-bold text-red-800">Contrato Kabum</p>
                <p className="text-xs text-red-600">Vence em 5 dias</p>
              </div>
              <button className="text-xs bg-red-600 text-white px-3 py-1 rounded-md font-medium">Renovar</button>
            </div>
            <div className="p-4 rounded-lg bg-amber-50 border border-amber-100 flex justify-between items-center">
              <div>
                <p className="text-sm font-bold text-amber-800">Licenças Microsoft</p>
                <p className="text-xs text-amber-600">Vence em 30 dias</p>
              </div>
              <button className="text-xs bg-amber-600 text-white px-3 py-1 rounded-md font-medium">Analisar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
