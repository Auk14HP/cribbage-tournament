// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Select } from './Select';

afterEach(cleanup);

const BoardSelect = ({ onChange }: { onChange: (value: string) => void }) => (
	<label>
		Board
		<Select value="1" onChange={(event) => onChange(event.target.value)}>
			<option value="1">1</option>
			<option value="2">2</option>
		</Select>
	</label>
);

describe('Select', () => {
	it('is named by its label', () => {
		render(<BoardSelect onChange={() => {}} />);
		expect(screen.getByRole('combobox', { name: 'Board' })).toHaveValue('1');
	});

	it('hides its chevron from screen readers', () => {
		const { container } = render(<BoardSelect onChange={() => {}} />);
		expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
	});

	it('passes the option picked to its onChange', async () => {
		const onChange = vi.fn();
		render(<BoardSelect onChange={onChange} />);
		await userEvent.setup().selectOptions(screen.getByRole('combobox', { name: 'Board' }), '2');
		expect(onChange).toHaveBeenCalledWith('2');
	});
});
