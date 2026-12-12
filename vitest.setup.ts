import { vi } from 'vitest'

const mockCanvasContext = {
  moveTo: vi.fn(),
  lineTo: vi.fn(),
  scale: vi.fn(),
  clearRect: vi.fn(),
  beginPath: vi.fn(),
  stroke: vi.fn(),
}

if (typeof window !== undefined && window.HTMLCanvasElement) {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation((contextId) => {
    if (contextId === '2d') {
      return mockCanvasContext as unknown as CanvasRenderingContext2D
    }
    return null
  })
}
