import { render, screen, fireEvent } from '@testing-library/react';
import Counter from './Counter';

test('increment counter', () => {
  render(<Counter />);

  const button = screen.getByText('+');
  fireEvent.click(button);

  expect(screen.getByText('Compteur : 1')).toBeInTheDocument();
});