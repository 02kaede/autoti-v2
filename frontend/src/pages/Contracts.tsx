import React, { useEffect, useState } from 'react';
import { FileText, Plus, Search } from 'lucide-react';
import { contractApi } from '../services/api';
import Modal from '../components/Modal';
import ContractModal from '../components/ContractModal';

export default function Contracts() {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    loadContracts();
  }, []);

  async function loadContracts() {
    setLoading(true);
    try {
      const res = await contractApi.list();
      setContracts(res.data);
    } catch (e) {
      console.error("Erro ao carregar contratos", e);
    } finally {
      setLoading(false);
    }
  }

  const filteredContracts = contracts.filter((c: any) => 
    c.fornecedor.toLowerCase().includes(search.toLowerCase()) || 
    c.cod_contrato.includes(search)
  );

  return (
    <div className="flex flex-col gap-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Contratos</h2>
          <p className="text-secondary">Gestão de fornecedores e prazos de vencimento.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-dark transition-all shadow-sm"
        >
          <Plus size={20} />
          Novo Contrato
        </button>
      </header>

      <div className="flex gap-4 items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
          <input 
            type="text" 
            placeholder="Buscar por fornecedor ou código do contrato..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Cadastrar Novo Contrato"
      >
        <ContractModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onSuccess={loadContracts} 
        />
      </Modal>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-sm font-bold text-secondary uppercase tracking-wider">Código</th>
              <th className="px-6 py-4 text-sm font-bold text-secondary uppercase tracking-wider">Fornecedor</th>
              <th className="px-6 py-4 text-sm font-bold text-secondary uppercase tracking-wider">Objeto</th>
              <th className="px-6 py-4 text-sm font-bold text-secondary uppercase tracking-wider">Vencimento</th>
              <th className="px-6 py-4 text-sm font-bold text-secondary uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-sm font-bold text-secondary uppercase tracking-wider text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-secondary italic">Carregando contratos...</td>
              </tr>
            ) : filteredContracts.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-secondary italic">Nenhum contrato encontrado.</td>
              </tr>
            ) : (
              filteredContracts.map((con: any) => (
                <tr key={con.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-sm text-slate-600">{con.cod_contrato}</td>
                  <td className="px-6 py-4 font-medium text-slate-800">{con.fornecedor}</td>
                  <td className="px-6 py-4 text-sm text-slate-600 truncate max-w-xs">{con.objeto}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{con.dt_vencimento || '—'}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      con.status === 'ativo' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {con.status}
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
