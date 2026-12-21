import { describe, expect, test } from 'vitest'

import { getCodePenSrc } from './code-pen-src'

describe('getCodePenSrc', () => {
  test('uses a string tab as default-tab', () => {
    expect(
      getCodePenSrc({
        codePenId: 'YwygoQ',
        tabs: 'result',
      })
    ).toBe(
      'https://codepen.io/team/codepen/embed/YwygoQ?height=265&theme-id=default&default-tab=result'
    )
  })

  test('uses the first tab when tabs is an array', () => {
    expect(
      getCodePenSrc({
        codePenId: 'YwygoQ',
        tabs: ['css', 'js'],
      })
    ).toContain('default-tab=css')
    expect(
      getCodePenSrc({
        codePenId: 'YwygoQ',
        tabs: ['css', 'js'],
      })
    ).not.toContain('default-tab=css,js')
  })
})
