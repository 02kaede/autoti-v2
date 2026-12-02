import React, { useEffect, useState } from 'react';
import { Package, Plus, Link as LinkIcon, Search } from 'lucide-react';
import { assetApi } from '../services/api';
import Modal from '../components/Modal';
import AssetModal from '../components/AssetModal';

export default function Assets() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    loadAssets();
  }, []);

  async function loadAssets() {
    setLoading(true);
    try {
      const res = await assetApi.list();
      setAssets(res.data);
    } catch (e) {
      console.error("Erro ao carregar ativos", e);
    } finally {
      setLoading(false);
    }
  }

  const filteredAssets = assets.filter((a: any) => 
    a.nome.toLowerCase().includes(search.toLowerCase()) || 
    a.num_serie?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Ativos de TI</h2>
          <p className="text-secondary">Controle de inventário e vínculo com funcionários.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-dark transition-all shadow-sm"
        >
          <Plus size={20} />
          Novo Ativo
        </button>
      </header>

      <div className="flex gap-4 items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
          <input 
            type="text" 
            placeholder="Buscar ativo por nome ou número de série..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Cadastrar Novo Ativo"
      >
        <AssetModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onSuccess={loadAssets} 
        />
      </Modal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-12 text-center text-secondary italic">Carregando inventário...</div>
        ) : filteredAssets.length === 0 ? (
          <div className="col-span-full py-12 text-center text-secondary italic">Nenhum ativo encontrado.</div>
        ) : (
          filteredAssets.map((asset: any) => (
            <div key={asset.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-xl bg-slate-100 text-slate-600 group-hover:bg-primary group-hover:text-white transition-colors">
                  <Package size={24} />
                </div>
                <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                  asset.status === 'disponivel' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {asset.status}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-slate-800">{asset.nome}</h3>
              <p className="text-sm text-secondary mb-4">{asset.marca} {asset.modelo}</p>
              
              <div className="flex flex-col gap-2 mb-6">
                <div className="flex justify-between text-xs">
                  <span className="text-secondary">Série:</span>
                  <span className="font-mono font-medium text-slate-600">{asset.num_serie}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-secondary">Fornecedor:</span>
                  <span className="font-medium text-slate-600">{asset.fornecedor}</span>
                </div>
              </div>

              <button className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-700 py-2 rounded-lg font-medium hover:bg-primary hover:text-white transition-all">
                <LinkIcon size={16} />
                Vincular Funcionário
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
