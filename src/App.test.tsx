import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

test('renders and counter increments', async () => {
  render(<App />)
  console.log('loading test file...')
  const btn = screen.getByRole('button', { name: /count is 0/i })
  await userEvent.click(btn)
  expect(screen.getByRole('button', { name: /count is 1/i })).toBeInTheDocument()
})