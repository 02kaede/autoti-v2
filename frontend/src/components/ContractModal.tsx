import React, { useState } from 'react';
import { contractApi } from '../services/api';

interface ContractModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function ContractModal({ isOpen, onClose, onSuccess }: ContractModalProps) {
  const [formData, setFormData] = useState({
    cod_contrato: '',
    fornecedor: '',
    objeto: '',
    cnpj: '',
    dt_vencimento: '',
    status: 'ativo',
    tipo_servico: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await contractApi.create(formData);
      onSuccess();
      onClose();
    } catch (err) {
      alert("Erro ao cadastrar contrato.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-secondary uppercase">Código do Contrato</label>
          <input 
            required
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
            value={formData.cod_contrato}
            onChange={e => setFormData({...formData, cod_contrato: e.target.value})}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-secondary uppercase">Fornecedor</label>
          <input 
            required
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
            value={formData.fornecedor}
            onChange={e => setFormData({...formData, fornecedor: e.target.value})}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs font-bold text-secondary uppercase">Objeto / Descrição</label>
        <textarea 
          rows={3}
          className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
          value={formData.objeto}
          onChange={e => setFormData({...formData, objeto: e.target.value})}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-secondary uppercase">CNPJ</label>
          <input 
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
            value={formData.cnpj}
            onChange={e => setFormData({...formData, cnpj: e.target.value})}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-secondary uppercase">Data Vencimento</label>
          <input 
            type="date"
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
            value={formData.dt_vencimento}
            onChange={e => setFormData({...formData, dt_vencimento: e.target.value})}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-secondary uppercase">Status</label>
          <select 
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
            value={formData.status}
            onChange={e => setFormData({...formData, status: e.target.value})}
          >
            <option value="ativo">Ativo</option>
            <option value="encerrado">Encerrado</option>
            <option value="pendente">Pendente</option>
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-secondary uppercase">Tipo de Serviço</label>
          <input 
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
            value={formData.tipo_servico}
            onChange={e => setFormData({...formData, tipo_servico: e.target.value})}
          />
        </div>
      </div>

      <button 
        className="mt-4 w-full py-3 bg-primary text-white rounded-lg font-bold hover:bg-primary-dark transition-all shadow-sm"
      >
        Cadastrar Contrato
      </button>
    </form>
  );
}
