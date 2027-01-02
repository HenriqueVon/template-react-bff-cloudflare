// @vitest-environment jsdom
import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { render } from '@/i18n/test-render';
import { useFormat } from '@/i18n/use-format';
import { DataList } from './DataList';
import { DetailFields, DetailSection } from './details';
import { SelectField } from './fields';

type Thing = { id: string; name: string };

const list = {
  label   : 'Things',
  rows    : [{ id: '1', name: 'First' }],
  columns : [{ id: 'name', header: 'Name', cell: (row: Thing) => row.name, primary: true }],
  rowKey  : (row: Thing) => row.id,
  rowName : (row: Thing) => row.name,
};

describe('DataList', () => {
  it.each(['table', 'cards'] as const)('should show the buttons of each record as %s when it can be changed', (view) => {
    render(<DataList {...list} view={view} onEdit={vi.fn()} onDelete={vi.fn()} />);

    expect(screen.getByText('First')).toBeTruthy();
    expect(screen.getAllByRole('button')).toHaveLength(2);
  });

  it.each(['table', 'cards'] as const)('should be read only as %s without the actions, with no empty column', (view) => {
    render(<DataList {...list} view={view} />);

    expect(screen.getByText('First')).toBeTruthy();
    expect(screen.queryAllByRole('button')).toHaveLength(0);
    expect(screen.queryAllByRole('columnheader')).toHaveLength(view === 'table' ? 1 : 0);
  });
});

describe('SelectField', () => {
  it('should tie the label and the error to the control', () => {
    render(
      <SelectField label="Kind" error="Choose a kind" defaultValue="b">
        <option value="a">A</option>
        <option value="b">B</option>
      </SelectField>,
    );

    const select = screen.getByLabelText('Kind') as HTMLSelectElement;

    expect(select.value).toBe('b');
    expect(select.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById(select.getAttribute('aria-describedby')!)?.textContent).toBe('Choose a kind');
  });
});

describe('details of a record', () => {
  it('should show the title, the action and each label with its value', () => {
    render(
      <DetailSection title="Delivery" action={<button type="button">Change</button>}>
        <DetailFields rows={[['City', 'Example City'], ['Code', 'abc']]} />
      </DetailSection>,
    );

    expect(screen.getByRole('heading', { name: 'Delivery' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Change' })).toBeTruthy();
    expect(screen.getAllByRole('term').map((term) => term.textContent)).toEqual(['City', 'Code']);
    expect(screen.getAllByRole('definition').map((value) => value.textContent)).toEqual(['Example City', 'abc']);
  });
});

describe('useFormat', () => {
  function Time({ value }: { value: string | null }) {
    return <p data-testid="time">{useFormat().dateTime(value)}</p>;
  }

  it('should show the date with the time', () => {
    // Without a zone, so the text is the same in every time zone
    render(<Time value="2026-11-13T15:45:00" />);

    expect(screen.getByTestId('time').textContent).toMatch(/Nov 13, 2026.*3:45/);
  });

  it.each([null, 'not a date'])('should show nothing for %s', (value) => {
    render(<Time value={value} />);

    expect(screen.getByTestId('time').textContent).toBe('');
  });
});
