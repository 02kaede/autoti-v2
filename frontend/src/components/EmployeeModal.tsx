import React, { useState } from 'react';
import { employeeApi } from '../services/api';

interface EmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function EmployeeModal({ isOpen, onClose, onSuccess }: EmployeeModalProps) {
  const [formData, setFormData] = useState({
    matricula: '',
    nome: '',
    email: '',
    departamento: '',
    cargo: '',
    cliente_alocado: '',
    status: 'ativo',
    dt_admissao: '',
    dt_desligamento: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await employeeApi.create(formData);
      onSuccess();
      onClose();
    } catch (err) {
      alert("Erro ao cadastrar funcionário. Verifique se a matrícula já existe.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-secondary uppercase">Matrícula</label>
          <input 
            required
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
            value={formData.matricula}
            onChange={e => setFormData({...formData, matricula: e.target.value})}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-secondary uppercase">Nome Completo</label>
          <input 
            required
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
            value={formData.nome}
            onChange={e => setFormData({...formData, nome: e.target.value})}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-secondary uppercase">Email</label>
          <input 
            type="email"
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
            value={formData.email}
            onChange={e => setFormData({...formData, email: e.target.value})}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-secondary uppercase">Status</label>
          <select 
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
            value={formData.status}
            onChange={e => setFormData({...formData, status: e.target.value})}
          >
            <option value="ativo">Ativo</option>
            <option value="demitido">Demitido</option>
            <option value="afastado">Afastado</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-secondary uppercase">Departamento</label>
          <input 
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
            value={formData.departamento}
            onChange={e => setFormData({...formData, departamento: e.target.value})}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-secondary uppercase">Cargo</label>
          <input 
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
            value={formData.cargo}
            onChange={e => setFormData({...formData, cargo: e.target.value})}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs font-bold text-secondary uppercase">Cliente Alocado</label>
        <input 
          className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
          value={formData.cliente_alocado}
          onChange={e => setFormData({...formData, cliente_alocado: e.target.value})}
        />
      </div>

      <button 
        disabled={loading}
        className="mt-4 w-full py-3 bg-primary text-white rounded-lg font-bold hover:bg-primary-dark transition-all disabled:opacity-50 shadow-sm"
      >
        {loading ? 'Salvando...' : 'Cadastrar Funcionário'}
      </button>
    </form>
  );
}
