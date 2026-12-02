import React, { useState } from 'react';
import { assetApi } from '../services/api';

interface AssetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function AssetModal({ isOpen, onClose, onSuccess }: AssetModalProps) {
  const [formData, setFormData] = useState({
    nome: '',
    marca: '',
    modelo: '',
    fornecedor: '',
    num_serie: '',
    status: 'disponivel',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await assetApi.create(formData);
      onSuccess();
      onClose();
    } catch (err) {
      alert("Erro ao cadastrar ativo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label className="text-xs font-bold text-secondary uppercase">Nome do Ativo</label>
        <input 
          required
          placeholder="Ex: Notebook Dell Latitude"
          className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
          value={formData.nome}
          onChange={e => setFormData({...formData, nome: e.target.value})}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-secondary uppercase">Marca</label>
          <input 
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
            value={formData.marca}
            onChange={e => setFormData({...formData, marca: e.target.value})}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-secondary uppercase">Modelo</label>
          <input 
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
            value={formData.modelo}
            onChange={e => setFormData({...formData, modelo: e.target.value})}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-secondary uppercase">Nº de Série / Tag</label>
          <input 
            required
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
            value={formData.num_serie}
            onChange={e => setFormData({...formData, num_serie: e.target.value})}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-secondary uppercase">Status</label>
          <select 
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
            value={formData.status}
            onChange={e => setFormData({...formData, status: e.target.value})}
          >
            <option value="disponivel">Disponível</option>
            <option value="alocado">Alocado</option>
            <option value="manutencao">Manutenção</option>
            <option value="descartado">Descartado</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs font-bold text-secondary uppercase">Fornecedor</label>
        <input 
          className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
          value={formData.fornecedor}
          onChange={e => setFormData({...formData, fornecedor: e.target.value})}
        />
      </div>

      <button 
        disabled={loading}
        className="mt-4 w-full py-3 bg-primary text-white rounded-lg font-bold hover:bg-primary-dark transition-all disabled:opacity-50 shadow-sm"
      >
        {loading ? 'Salvando...' : 'Cadastrar Ativo'}
      </button>
    </form>
  );
}
