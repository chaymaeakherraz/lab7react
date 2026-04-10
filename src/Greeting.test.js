import { render, screen } from '@testing-library/react';
import Greeting from './Greeting';

test('affiche le bon message', () => {
  render(<Greeting name="Alice" />);
  expect(screen.getByText('Bonjour, Alice')).toBeInTheDocument();
});