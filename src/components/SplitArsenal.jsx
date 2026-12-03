import { ShieldAlert, Code2 } from 'lucide-react';
import { CYBER_ARSENAL, FULLSTACK_ARSENAL } from '../data/portfolioData';

export default function SplitArsenal({ activeTrack }) {
  const columns =
    activeTrack === 'fullstack'
      ? [
          { data: FULLSTACK_ARSENAL, accent: 'fullstack', icon: Code2 },
          { data: CYBER_ARSENAL, accent: 'cyber', icon: ShieldAlert },
        ]
      : [
          { data: CYBER_ARSENAL, accent: 'cyber', icon: ShieldAlert },
          { data: FULLSTACK_ARSENAL, accent: 'fullstack', icon: Code2 },
        ];

  return (
    <section id="arsenal" className="border-b border-white/10 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
            02 // Technical Arsenal
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Two-Column Capability Matrix
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {columns.map(({ data, accent, icon: Icon }) => {
            const isCyber = accent === 'cyber';
            const isDimmed =
              (activeTrack === 'cyber' && !isCyber) ||
              (activeTrack === 'fullstack' && isCyber);

            return (
              <div
                key={data.title}
                className={`glass-card rounded-2xl p-6 transition-all duration-300 ${
                  isCyber ? 'border-t-2 border-t-[#10B981]' : 'border-t-2 border-t-[#FF5500]'
                } ${isDimmed ? 'opacity-55' : 'opacity-100'}`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                      isCyber
                        ? 'bg-[#10B981]/15 text-[#10B981]'
                        : 'bg-[#FF5500]/15 text-[#FF5500]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-lg font-bold text-white">{data.title}</h3>
                </div>

                <div className="mt-6 space-y-5">
                  {data.groups.map((group) => (
                    <div key={group.label}>
                      <div className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {group.label}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className={`rounded-md border border-white/10 bg-[#070B14]/80 px-2.5 py-1 font-mono text-xs text-slate-200 transition-colors ${
                              isCyber
                                ? 'hover:border-[#10B981]/50 hover:text-[#10B981]'
                                : 'hover:border-[#FF5500]/50 hover:text-[#FF5500]'
                            }`}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
