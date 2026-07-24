import React from 'react';
import { Award, Users, TrendingUp, Compass } from 'lucide-react';

export default function MetricsBar() {
  const metrics = [
    {
      id: 1,
      value: '3.71',
      suffix: '/ 4.00',
      label: 'IPK Akademik',
      description: 'Universitas Sumatera Utara',
      icon: Award,
      color: 'from-amber-500 to-yellow-400',
      textColor: 'text-amber-400',
      borderColor: 'hover:border-amber-500/40',
    },
    {
      id: 2,
      value: '500+',
      suffix: '',
      label: 'Akademisi Dibantu',
      description: 'Konsultasi Metodologi Statistik BPS',
      icon: Users,
      color: 'from-teal-500 to-cyan-400',
      textColor: 'text-teal-400',
      borderColor: 'hover:border-teal-500/40',
    },
    {
      id: 3,
      value: '85%',
      suffix: '',
      label: 'Engagement Boost',
      description: 'Adopsi Teknologi & Kampanye Inovasi',
      icon: TrendingUp,
      color: 'from-cyan-500 to-blue-400',
      textColor: 'text-cyan-400',
      borderColor: 'hover:border-cyan-500/40',
    },
    {
      id: 4,
      value: 'Finalis',
      suffix: ' ASEAN',
      label: 'Data Science 2025',
      description: 'SAP & ASEAN Foundation (Brunei)',
      icon: Compass,
      color: 'from-emerald-500 to-teal-400',
      textColor: 'text-emerald-400',
      borderColor: 'hover:border-emerald-500/40',
    },
  ];

  return (
    <section className="relative py-8 bg-slate-900/60 border-y border-slate-800/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {metrics.map((metric) => {
            const IconComponent = metric.icon;
            return (
              <div
                key={metric.id}
                className={`group relative p-5 rounded-2xl bg-slate-950/60 border border-slate-800/80 ${metric.borderColor} transition-all duration-300 hover:scale-[1.02] flex items-center gap-4`}
              >
                <div className={`w-12 h-12 rounded-xl bg-slate-900 border border-slate-700/60 flex items-center justify-center shrink-0 ${metric.textColor} group-hover:scale-110 transition-transform`}>
                  <IconComponent className="w-6 h-6" />
                </div>

                <div>
                  <div className="flex items-baseline gap-1">
                    <span className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${metric.textColor}`}>
                      {metric.value}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">{metric.suffix}</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-200 mt-0.5">{metric.label}</h4>
                  <p className="text-[11px] text-slate-400 leading-tight">{metric.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
