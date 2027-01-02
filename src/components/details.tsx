import type { ReactNode } from 'react';
import { Card } from './Card';

export type DetailRow = [string, ReactNode];

// A card with a title, for a page that shows one record in parts (an order, a customer).
export function DetailSection({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <Card className="p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-title-sm font-medium text-on-surface">{title}</h2>
        {action}
      </div>
      {children}
    </Card>
  );
}

// Labels and values in two columns. A long value without spaces (a URL, an id) wraps instead of widening the card.
export function DetailFields({ rows }: { rows: DetailRow[] }) {
  return (
    <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-1.5 text-body-md">
      {rows.map(([label, value]) => (
        <div key={label} className="contents">
          <dt className="text-on-surface-variant">{label}</dt>
          <dd className="min-w-0 text-on-surface [overflow-wrap:anywhere]">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
