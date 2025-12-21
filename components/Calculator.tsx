
import React, { useState, useEffect } from 'react';
import { Section, SectionHeader, Card } from './Shared';
import { TrendingUp, AlertTriangle, CheckCircle, Info } from 'lucide-react';

const Calculator: React.FC = () => {
  const [salary, setSalary] = useState<number>(10000);
  const [obligations, setObligations] = useState<number>(2000);
  const [showTooltip, setShowTooltip] = useState(false);
  const [result, setResult] = useState<{
    dbr: number;
    maxInstallment: number;
    available: number;
    status: string;
    statusColor: string;
    icon: React.ReactNode;
    advice: string;
  } | null>(null);

  useEffect(() => {
    calculate();
  }, [salary, obligations]);

  const calculate = () => {
    if (!salary || salary <= 0) {
      setResult(null);
      return;
    }
    const DBR_LIMIT = 0.45;
    const maxInstallment = salary * DBR_LIMIT;
    const obs = obligations || 0;
    const actualDbr = (obs / salary) * 100;
    const visualDbr = Math.min(actualDbr, 100); 
    const available = Math.max(0, maxInstallment - obs);

    let status = '';
    let statusColor = '';
    let icon = null;
    let advice = '';

    if (actualDbr <= 30) {
      status = 'ملاءة مالية ممتازة';
      statusColor = 'text-emerald-600';
      icon = <CheckCircle size={24} className="text-emerald-600" />;
      advice = 'وضعك المالي سليم جداً، لديك فرصة عالية للحصول على تمويل إضافي بأفضل الشروط.';
    } else if (actualDbr <= 45) {
      status = 'ملاءة مالية جيدة';
      statusColor = 'text-blue-600';
      icon = <TrendingUp size={24} className="text-blue-600" />;
      advice = 'وضعك مستقر وتلتزم بالحدود النظامية (45%). لديك إمكانية للحصول على تمويل.';
    } else {
      status = 'عبء مالي مرتفع';
      statusColor = 'text-red-600';
      icon = <AlertTriangle size={24} className="text-red-600" />;
      advice = 'التزاماتك تجاوزت الحد النظامي. قد تحتاج إلى جدولة لترتيب وضعك المالي.';
    }

    setResult({
      dbr: visualDbr,
      maxInstallment,
      available,
      status,
      statusColor,
      icon,
      advice
    });
  };

  const getGaugeColor = (pct: number) => {
    if (pct <= 30) return '#10B981';
    if (pct <= 45) return '#3B82F6';
    return '#DC2626';
  };

  return (
    <Section id="calculator">
      <Card>
        <SectionHeader eyebrow="أدوات ذكية" title="حاسبة الالتزامات" />
        <div className="space-y-6 mt-4">
          <div className="space-y-6 bg-white/50 p-2 rounded-xl">
            <div>
              <div className="flex justify-between mb-2 items-center">
                <label className="text-[12px] font-bold text-brand">الراتب الشهري</label>
                <div className="bg-white border border-gold/30 rounded-lg px-2 py-1 text-[13px] font-bold">{salary}</div>
              </div>
              <input type="range" min="3000" max="50000" step="500" value={salary} onChange={(e) => setSalary(Number(e.target.value))} className="w-full accent-gold" />
            </div>
            <div>
              <div className="flex justify-between mb-2 items-center">
                <label className="text-[12px] font-bold text-brand">الأقساط الشهرية</label>
                <div className="bg-white border border-gold/30 rounded-lg px-2 py-1 text-[13px] font-bold">{obligations}</div>
              </div>
              <input type="range" min="0" max={salary} step="100" value={obligations} onChange={(e) => setObligations(Number(e.target.value))} className="w-full accent-brand" />
            </div>
          </div>
          {result && (
            <div className="text-center pt-2">
               <div className="flex justify-center mb-6 relative">
                  <svg viewBox="0 0 36 36" className="w-40 h-40 transform -rotate-90">
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#f3f4f6" strokeWidth="2.5" />
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke={getGaugeColor(result.dbr)} strokeWidth="2.5" strokeDasharray={`${result.dbr}, 100`} />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-[10px] text-muted">نسبة الاستقطاع</span>
                    <span className={`text-[26px] font-extrabold ${result.statusColor}`}>{(obligations/salary*100).toFixed(0)}%</span>
                  </div>
               </div>
               <div className={`p-4 rounded-xl border ${result.statusColor.replace('text-', 'bg-').replace('600', '50')} border-current`}>
                  <div className="flex items-center gap-2 mb-2">
                    {result.icon}
                    <span className="font-bold text-[13px]">{result.status}</span>
                  </div>
                  <p className="text-[11px] leading-relaxed">{result.advice}</p>
               </div>
            </div>
          )}
        </div>
      </Card>
    </Section>
  );
};

export default Calculator;
