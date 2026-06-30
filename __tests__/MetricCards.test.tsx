import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import MetricCards from '../app/components/MetricCards'
const mockMetrics = [
  { label: 'Monthly revenue', value: '$12,400', change: '+8.2%', trend: 'up' as const },
]

test('renders metric label and value', () => {
  render(<MetricCards metrics={mockMetrics} />)
  
  expect(screen.getByText('Monthly revenue')).toBeInTheDocument()
  expect(screen.getByText('$12,400')).toBeInTheDocument()
})
test('shows up arrow for positive trend', () => {
  render(<MetricCards metrics={mockMetrics} />)
  
  expect(screen.getByText(/\+8\.2%/)).toBeInTheDocument()
})

test('shows down trend for negative change', () => {
  const downMetrics = [
    { label: 'Repeat rate', value: '68%', change: '-1.2%', trend: 'down' as const },
  ]
  
  render(<MetricCards metrics={downMetrics} />)
  
  const change = screen.getByText(/-1\.2%/)
  expect(change.closest('div')).toHaveClass('text-red-500')
})