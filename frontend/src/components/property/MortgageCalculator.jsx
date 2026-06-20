import { useState, useMemo } from 'react';
import { Calculator } from 'lucide-react';
import { formatPrice } from '../ui';

export default function MortgageCalculator({ propertyPrice }) {
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [years, setYears] = useState(15);
  const [rate, setRate] = useState(18);

  const { downPayment, loanAmount, monthlyPayment, totalInterest, totalPayment } = useMemo(() => {
    const downPayment = (propertyPrice * downPaymentPct) / 100;
    const loanAmount = propertyPrice - downPayment;
    const monthlyRate = rate / 100 / 12;
    const months = years * 12;
    const monthlyPayment = monthlyRate === 0
      ? loanAmount / months
      : (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayment = monthlyPayment * months;
    const totalInterest = totalPayment - loanAmount;
    return { downPayment, loanAmount, monthlyPayment, totalInterest, totalPayment };
  }, [propertyPrice, downPaymentPct, years, rate]);

  return (
    <div className="card p-6">
      <div className="flex items-center gap-2.5 mb-5">
        <Calculator className="w-4.5 h-4.5 text-clay-500" />
        <h3 className="font-display text-lg font-600 text-charcoal">Mortgage calculator</h3>
      </div>

      <div className="space-y-5 mb-6">
        <SliderField label="Down payment" value={downPaymentPct} onChange={setDownPaymentPct}
          min={5} max={50} step={5} suffix="%" display={formatPrice(downPayment)} />
        <SliderField label="Loan term" value={years} onChange={setYears}
          min={5} max={25} step={1} suffix=" yrs" />
        <SliderField label="Interest rate" value={rate} onChange={setRate}
          min={8} max={28} step={0.5} suffix="%" />
      </div>

      <div className="border-t border-taupe/60 pt-5 space-y-2.5">
        <Row label="Loan amount" value={formatPrice(loanAmount)} />
        <Row label="Monthly repayment" value={formatPrice(Math.round(monthlyPayment))} highlight />
        <Row label="Total interest" value={formatPrice(Math.round(totalInterest))} />
        <Row label="Total repayment" value={formatPrice(Math.round(totalPayment))} />
      </div>

      <p className="text-[11px] text-charcoal/40 mt-4 leading-relaxed">
        Estimate only. Actual terms depend on your lender's assessment, credit profile and prevailing rates at application.
      </p>
    </div>
  );
}

function SliderField({ label, value, onChange, min, max, step, suffix = '', display }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm text-charcoal/70">{label}</span>
        <span className="font-mono text-sm font-500 text-charcoal">{display || `${value}${suffix}`}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 bg-taupe/60 rounded-full appearance-none cursor-pointer accent-clay-500" />
    </div>
  );
}

function Row({ label, value, highlight }) {
  return (
    <div className="flex items-center justify-between">
      <span className={`text-sm ${highlight ? 'text-charcoal font-600' : 'text-charcoal/60'}`}>{label}</span>
      <span className={`font-mono ${highlight ? 'text-base font-600 text-clay-600' : 'text-sm text-charcoal/80'}`}>{value}</span>
    </div>
  );
}
