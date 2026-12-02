import React, { useEffect, useState } from 'react';
import { Users, Plus, Search, Filter } from 'lucide-react';
import { employeeApi } from '../services/api';
import Modal from '../components/Modal';
import EmployeeModal from '../components/EmployeeModal';

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    loadEmployees();
  }, [status]);

  async function loadEmployees() {
    setLoading(true);
    try {
      const res = await employeeApi.list({ status });
      setEmployees(res.data);
    } catch (e) {
      console.error("Erro ao carregar funcionários", e);
    } finally {
      setLoading(false);
    }
  }

  const filteredEmployees = employees.filter(e => 
    e.nome.toLowerCase().includes(search.toLowerCase()) || 
    e.matricula.includes(search)
  );

  return (
    <div className="flex flex-col gap-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Funcionários</h2>
          <p className="text-secondary">Gerencie a alocação e dados da equipe.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-dark transition-all shadow-sm"
        >
          <Plus size={20} />
          Novo Funcionário
        </button>
      </header>

      <div className="flex gap-4 items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
          <input 
            type="text" 
            placeholder="Buscar por nome ou matrícula..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 border-l pl-4 border-slate-200">
          <Filter size={18} className="text-secondary" />
          <select 
            className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            value={status}
            onChange={e => setStatus(e.target.value)}
          >
            <option value="">Todos os status</option>
            <option value="ativo">Ativo</option>
            <option value="demitido">Demitido</option>
            <option value="afastado">Afastado</option>
          </select>
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Cadastrar Novo Funcionário"
      >
        <EmployeeModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onSuccess={loadEmployees} 
        />
      </Modal>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-sm font-bold text-secondary uppercase tracking-wider">Matrícula</th>
              <th className="px-6 py-4 text-sm font-bold text-secondary uppercase tracking-wider">Nome</th>
              <th className="px-6 py-4 text-sm font-bold text-secondary uppercase tracking-wider">Cargo / Depto</th>
              <th className="px-6 py-4 text-sm font-bold text-secondary uppercase tracking-wider">Cliente</th>
              <th className="px-6 py-4 text-sm font-bold text-secondary uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-sm font-bold text-secondary uppercase tracking-wider text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-secondary italic">Carregando dados...</td>
              </tr>
            ) : filteredEmployees.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-secondary italic">Nenhum funcionário encontrado.</td>
              </tr>
            ) : (
              filteredEmployees.map((emp: any) => (
                <tr key={emp.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-sm text-slate-600">{emp.matricula}</td>
                  <td className="px-6 py-4 font-medium text-slate-800">{emp.nome}</td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-700">{emp.cargo}</p>
                    <p className="text-xs text-secondary">{emp.departamento}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{emp.cliente_alocado || '—'}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      emp.status === 'ativo' ? 'bg-emerald-100 text-emerald-700' : 
                      emp.status === 'demitido' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {emp.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary hover:underline text-sm font-medium">Detalhes</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
