import React from 'react';

export default function BottomNav({ activeTab, onSwitchTab }) {
  const items = [
    { id: 'santri', label: 'Santri', icon: 'fa-solid fa-users' },
    { id: 'mushola', label: 'Mushola', icon: 'fa-solid fa-mosque' },
    { id: 'piket', label: 'Piket', icon: 'fa-solid fa-broom' },
    { id: 'rekap', label: 'Rekap', icon: 'fa-solid fa-chart-pie' },
    { id: 'menu', label: 'Menu', icon: 'fa-solid fa-table-cells-large' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/85 dark:bg-slate-900/90 backdrop-blur-2xl border-t border-white/60 dark:border-slate-800 shadow-[0_-8px_30px_rgba(0,0,0,0.06)] safe-bottom">
      <div className="grid grid-cols-5 items-center max-w-lg mx-auto py-1 px-1">
        {items.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSwitchTab(item.id)}
              className={`bnav-btn py-1.5 px-0.5 rounded-2xl flex flex-col items-center justify-center transition-all ${
                isActive
                  ? 'text-pink-600 dark:text-pink-400 font-bold bg-pink-100/60 dark:bg-pink-950/40 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 font-medium'
              }`}
            >
              <i className={`${item.icon} text-base`} />
              <span className={`text-[9px] mt-0.5 tracking-tight ${isActive ? 'font-bold' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
