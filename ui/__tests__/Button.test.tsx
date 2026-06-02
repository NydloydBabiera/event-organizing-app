import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Button from '@/ui/Button'

describe('Button Component', () => {
  it('should render button with text', () => {
    render(<Button>Click me</Button>)
    
    const button = screen.getByRole('button', { name: /click me/i })
    expect(button).toBeInTheDocument()
  })

  it('should handle click events', async () => {
    const handleClick = jest.fn()
    
    render(<Button onClick={handleClick}>Click</Button>)
    
    const button = screen.getByRole('button')
    await userEvent.click(button)
    
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('should be disabled when loading is true', () => {
    render(<Button loading={true}>Loading</Button>)
    
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })

  it('should be disabled when disabled prop is true', () => {
    render(<Button disabled={true}>Disabled</Button>)
    
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
  })

  it('should apply custom className', () => {
    const customClass = 'custom-btn-class'
    
    render(<Button className={customClass}>Custom</Button>)
    
    const button = screen.getByRole('button')
    expect(button).toHaveClass(customClass)
  })

  it('should render icon on the left by default', () => {
    const icon = <span data-testid="test-icon">🎯</span>
    
    render(<Button icon={icon}>With Icon</Button>)
    
    const iconElement = screen.getByTestId('test-icon')
    expect(iconElement).toBeInTheDocument()
  })

  it('should render icon on the right when iconPosition is right', () => {
    const icon = <span data-testid="test-icon">🎯</span>
    
    render(<Button icon={icon} iconPosition="right">With Icon</Button>)
    
    const iconElement = screen.getByTestId('test-icon')
    expect(iconElement).toBeInTheDocument()
  })

  it('should not call onClick when loading is true', async () => {
    const handleClick = jest.fn()
    
    render(<Button loading={true} onClick={handleClick}>
      Loading
    </Button>)
    
    const button = screen.getByRole('button')
    await userEvent.click(button)
    
    expect(handleClick).not.toHaveBeenCalled()
  })
})
