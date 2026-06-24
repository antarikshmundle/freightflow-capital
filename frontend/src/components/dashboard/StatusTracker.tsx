import { useState } from 'react';
import { FileText, CheckCircle, Banknote, Clock } from 'lucide-react';

type Status = 'submitted' | 'approved' | 'disbursed';

const stages = [
  {
    id: 'submitted' as Status,
    label: 'Submitted',
    icon: FileText,
    description: 'Invoice received and queued for AI validation',
    time: '10:32 AM',
  },
  {
    id: 'approved' as Status,
    label: 'Approved',
    icon: CheckCircle,
    description: 'AI validation complete — risk score: 87/100',
    time: '10:45 AM',
  },
  {
    id: 'disbursed' as Status,
    label: 'Disbursed',
    icon: Banknote,
    description: 'Funds transferred to your registered bank account',
    time: '2:18 PM',
  },
];

export default function StatusTracker() {
  const [activeStatus, setActiveStatus] = useState<Status>('approved');

  const getStageIndex = (status: Status) => stages.findIndex((s) => s.id === status);
  const activeIndex = getStageIndex(activeStatus);

  return (
    <div className="bg-card border border-border rounded-2xl p-6 card-shadow">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display font-bold text-lg text-foreground">Invoice Status Tracker</h2>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="w-3.5 h-3.5" />
          <span>Invoice #FF-2024-0847</span>
        </div>
      </div>

      {/* Stage selector (demo) */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {stages.map((stage) => (
          <button
            key={stage.id}
            onClick={() => setActiveStatus(stage.id)}
            className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-all ${
              activeStatus === stage.id
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-secondary text-muted-foreground border-border hover:border-primary/40'
            }`}
          >
            Simulate: {stage.label}
          </button>
        ))}
      </div>

      {/* Progress bar */}
      <div className="relative mb-8">
        <div className="absolute top-5 left-5 right-5 h-0.5 bg-border" />
        <div
          className="absolute top-5 left-5 h-0.5 bg-primary transition-all duration-700"
          style={{ width: activeIndex === 0 ? '0%' : activeIndex === 1 ? '50%' : '100%' }}
        />
        <div className="relative flex justify-between">
          {stages.map((stage, index) => {
            const isCompleted = index < activeIndex;
            const isActive = index === activeIndex;
            return (
              <div key={stage.id} className="flex flex-col items-center gap-2 flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500 z-10 ${
                    isCompleted
                      ? 'bg-primary border-primary'
                      : isActive
                      ? 'bg-primary border-primary shadow-blue-glow'
                      : 'bg-card border-border'
                  }`}
                >
                  <stage.icon
                    className={`w-4 h-4 ${isCompleted || isActive ? 'text-white' : 'text-muted-foreground'}`}
                  />
                </div>
                <div className="text-center">
                  <div className={`font-display font-semibold text-xs ${isActive ? 'text-primary' : isCompleted ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {stage.label}
                  </div>
                  {(isActive || isCompleted) && (
                    <div className="text-muted-foreground text-[10px] mt-0.5">{stage.time}</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active stage description */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-primary text-sm font-medium">
            {stages[activeIndex].description}
          </span>
        </div>
      </div>
    </div>
  );
}
