import { useState, type FormEvent } from 'react';
import { PlusCircle } from 'lucide-react';
import { useLedgerStore } from '@/store/useLedgerStore';

const emptyForm = {
  billOfLadingNo: '',
  shipper: '',
  consignee: '',
  vessel: '',
  originPort: '',
  destinationPort: '',
  cargoDescription: '',
  weightTon: '',
  containerCount: '',
};

export function TransactionForm() {
  const queueCargoTransaction = useLedgerStore((s) => s.queueCargoTransaction);
  const [form, setForm] = useState(emptyForm);

  function update<K extends keyof typeof emptyForm>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.billOfLadingNo || !form.shipper || !form.consignee) return;

    queueCargoTransaction({
      billOfLadingNo: form.billOfLadingNo,
      shipper: form.shipper,
      consignee: form.consignee,
      vessel: form.vessel,
      originPort: form.originPort,
      destinationPort: form.destinationPort,
      cargoDescription: form.cargoDescription,
      weightTon: Number(form.weightTon) || 0,
      containerCount: Number(form.containerCount) || 0,
    });
    setForm(emptyForm);
  }

  return (
    <form onSubmit={handleSubmit} className="panel space-y-4 p-5">
      <h3 className="font-display text-base font-semibold text-white">선하증권(B/L) 등록</h3>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field label="B/L 번호" value={form.billOfLadingNo} onChange={(v) => update('billOfLadingNo', v)} required />
        <Field label="선박명" value={form.vessel} onChange={(v) => update('vessel', v)} />
        <Field label="송하인 (Shipper)" value={form.shipper} onChange={(v) => update('shipper', v)} required />
        <Field label="수하인 (Consignee)" value={form.consignee} onChange={(v) => update('consignee', v)} required />
        <Field label="출발항" value={form.originPort} onChange={(v) => update('originPort', v)} />
        <Field label="도착항" value={form.destinationPort} onChange={(v) => update('destinationPort', v)} />
        <Field
          label="중량 (톤)"
          type="number"
          value={form.weightTon}
          onChange={(v) => update('weightTon', v)}
        />
        <Field
          label="컨테이너 수"
          type="number"
          value={form.containerCount}
          onChange={(v) => update('containerCount', v)}
        />
      </div>

      <Field
        label="화물 내역"
        value={form.cargoDescription}
        onChange={(v) => update('cargoDescription', v)}
        textarea
      />

      <button
        type="submit"
        className="flex items-center gap-2 rounded-lg bg-signal-teal/90 px-4 py-2 text-sm font-medium text-abyss-950 transition hover:bg-signal-teal"
      >
        <PlusCircle className="h-4 w-4" /> 대기열에 추가
      </button>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
  required,
  textarea,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  textarea?: boolean;
}) {
  return (
    <label className="block text-xs text-mist-300">
      <span className="mb-1 block">
        {label} {required && <span className="text-signal-coral">*</span>}
      </span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={2}
          className="w-full rounded-lg border border-white/10 bg-abyss-950/60 px-3 py-2 text-sm text-mist-100 outline-none focus:border-brass-500/60"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          className="w-full rounded-lg border border-white/10 bg-abyss-950/60 px-3 py-2 text-sm text-mist-100 outline-none focus:border-brass-500/60"
        />
      )}
    </label>
  );
}
