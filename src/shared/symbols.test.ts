import { describe, expect, it } from 'vitest'
import { ALLOWED_SYMBOLS, isAllowedSymbol, SYMBOLS } from './symbols'

describe('symbols', () => {
  it('allows Nano (XNO) on its Binance spot pair', () => {
    expect(isAllowedSymbol('XNOUSDT')).toBe(true)
    expect(isAllowedSymbol('xnousdt')).toBe(true)
    expect(SYMBOLS.find((s) => s.id === 'xnousdt')?.label).toBe('XNO/USDT')
  })

  it('does not allow the retired NANOUSDT pair', () => {
    expect(isAllowedSymbol('NANOUSDT')).toBe(false)
  })

  it('keeps ids and Binance symbols unique', () => {
    expect(new Set(SYMBOLS.map((s) => s.id)).size).toBe(SYMBOLS.length)
    expect(ALLOWED_SYMBOLS.size).toBe(SYMBOLS.length)
  })
})
