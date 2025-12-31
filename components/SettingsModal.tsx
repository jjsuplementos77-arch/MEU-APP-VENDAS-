
import React, { useRef } from 'react';
import { Product, Sale, ActivityLog, SyncConfig } from '../types';

interface SettingsModalProps {
  onClose: () => void;
  products: Product[];
  sales: Sale[];
  logs: ActivityLog[];
  syncConfig: SyncConfig;
  onSyncConfigChange: (config: SyncConfig) => void;
  onManualSync: () => void;
  onImport: (data: { products: Product[], sales: Sale[], logs: ActivityLog[] }) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ 
  onClose, products, sales, logs, syncConfig, onSyncConfigChange, onManualSync, onImport 
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleWebhookChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSyncConfigChange({ ...syncConfig, webhookUrl: e.target.value });
  };

  const toggleAutoSync = () => {
    onSyncConfigChange({ ...syncConfig, autoSync: !syncConfig.autoSync });
  };

  const exportData = () => {
    const data = { products, sales, logs, exportDate: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `gestao_pro_backup.json`;
    link.click();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden flex flex-col border border-slate-100 dark:border-slate-800">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
          <h3 className="text-xl font-black text-slate-800 dark:text-slate-100 tracking-tight">Configurações</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors text-slate-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto max-h-[70vh] no-scrollbar">
          {/* Sessão Google Sheets */}
          <section className="space-y-4">
            <h4 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Sincronização Google Sheets</h4>
            
            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mb-1 block">URL do Webhook (Apps Script)</label>
                <input 
                  type="text"
                  value={syncConfig.webhookUrl}
                  onChange={handleWebhookChange}
                  placeholder="https://script.google.com/macros/s/..."
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs font-bold focus:ring-2 focus:ring-green-500 outline-none transition-all dark:text-slate-100"
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                <div>
                  <div className="font-bold text-slate-700 dark:text-slate-200 text-sm">Auto-Sincronizar</div>
                  <div className="text-[9px] text-slate-400">Salva no Sheets a cada venda</div>
                </div>
                <button 
                  onClick={toggleAutoSync}
                  className={`w-12 h-6 rounded-full relative transition-colors ${syncConfig.autoSync ? 'bg-green-600' : 'bg-slate-300 dark:bg-slate-600'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${syncConfig.autoSync ? 'left-7' : 'left-1'}`}></div>
                </button>
              </div>

              <button 
                onClick={onManualSync}
                disabled={!syncConfig.webhookUrl}
                className="w-full py-3 bg-blue-600 text-white font-black rounded-2xl text-[10px] uppercase tracking-widest disabled:opacity-30 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Sincronizar Agora
              </button>
            </div>
          </section>

          {/* Backup Local */}
          <section className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
            <h4 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Backup & Memória Local</h4>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={exportData}
                className="flex flex-col items-center gap-2 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl hover:bg-slate-100"
              >
                <div className="text-green-600">💾</div>
                <span className="text-[10px] font-black uppercase tracking-tight text-slate-600 dark:text-slate-400">Exportar</span>
              </button>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex flex-col items-center gap-2 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl hover:bg-slate-100"
              >
                <div className="text-orange-500">📂</div>
                <span className="text-[10px] font-black uppercase tracking-tight text-slate-600 dark:text-slate-400">Importar</span>
                <input type="file" ref={fileInputRef} className="hidden" accept=".json" onChange={(e) => {
                   const file = e.target.files?.[0];
                   if (file) {
                     const r = new FileReader();
                     r.onload = (ev) => onImport(JSON.parse(ev.target?.result as string));
                     r.readAsText(file);
                   }
                }} />
              </button>
            </div>
          </section>

          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl">
            <p className="text-[9px] font-bold text-blue-700 dark:text-blue-400 italic text-center">
              "Para conectar: Crie um Script no Google Sheets que receba um POST JSON e publique como Web App. Cole a URL gerada acima."
            </p>
          </div>
        </div>

        <div className="p-6 bg-slate-50 dark:bg-slate-800/50 flex flex-col items-center">
          <button 
            onClick={onClose}
            className="w-full py-4 bg-slate-900 dark:bg-slate-700 text-white font-black rounded-2xl uppercase text-xs tracking-widest"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
