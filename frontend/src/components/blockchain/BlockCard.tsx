import { useState } from 'react';
import { ChevronDown, Link2, Hash, Timer } from 'lucide-react';
import clsx from 'clsx';
import type { Block } from '@/types/blockchain';
import { shortHash, formatDateTime } from '@/utils/format';

export function BlockCard({ block, isLast }: { block: Block; isLast: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative pl-8">
      {!isLast && (
        <span className="link-thread absolute left-[11px] top-10 h-full w-px animate-pulseLink" />
      )}
      <span className="absolute left-0 top-3 flex h-6 w-6 items-center justify-center rounded-full border border-brass-500/40 bg-abyss-900 text-[10px] font-mono text-brass-400">
        {block.index}
      </span>

      <div className="panel mb-4 overflow-hidden">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
        >
          <div className="flex min-w-0 items-center gap-3">
            <Link2 className="h-4 w-4 shrink-0 text-signal-teal" />
            <div className="min-w-0">
              <p className="truncate font-mono text-sm text-white">{shortHash(block.hash, 10)}</p>
              <p className="text-xs text-mist-300">{formatDateTime(block.timestamp)}</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-4 text-xs text-mist-300">
            <span>{block.entries.length}건</span>
            <ChevronDown
              className={clsx('h-4 w-4 transition-transform', open && 'rotate-180')}
            />
          </div>
        </button>

        {open && (
          <div className="border-t border-white/5 bg-abyss-950/50 px-4 py-4 text-sm">
            <dl className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
              <Field label="Nonce" value={String(block.nonce)} icon={Hash} />
              <Field label="난이도" value={`${block.difficulty} (0${'0'.repeat(block.difficulty - 1)}…)`} />
              <Field label="Prev Hash" value={shortHash(block.previousHash, 6)} mono />
              <Field label="Timestamp" value={formatDateTime(block.timestamp)} icon={Timer} />
            </dl>

            <div className="mt-4 space-y-2">
              {block.entries.length === 0 && (
                <p className="text-xs text-mist-300">Genesis 블록 — 거래 데이터 없음</p>
              )}
              {block.entries.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-lg border border-white/5 bg-abyss-900/60 px-3 py-2 text-xs"
                >
                  {'billOfLadingNo' in entry ? (
                    <p className="text-mist-200">
                      <span className="text-brass-400">[B/L {entry.billOfLadingNo}]</span>{' '}
                      {entry.shipper} → {entry.consignee} · {entry.cargoDescription} (
                      {entry.weightTon}톤)
                    </p>
                  ) : (
                    <p className="text-mist-200">
                      <span
                        className={
                          entry.type === 'BUY' ? 'text-signal-coral' : 'text-signal-teal'
                        }
                      >
                        [{entry.type === 'BUY' ? '매수' : '매도'}]
                      </span>{' '}
                      {entry.company} · {entry.cerAmount} tCO₂e @ ${entry.pricePerUnit}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  icon: Icon,
  mono,
}: {
  label: string;
  value: string;
  icon?: typeof Hash;
  mono?: boolean;
}) {
  return (
    <div>
      <dt className="mb-0.5 flex items-center gap-1 text-mist-300">
        {Icon && <Icon className="h-3 w-3" />} {label}
      </dt>
      <dd className={clsx('text-mist-100', mono && 'font-mono')}>{value}</dd>
    </div>
  );
}
