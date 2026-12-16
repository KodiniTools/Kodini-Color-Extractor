import { describe, it, expect } from 'vitest'
import { translations } from '../i18n/translations'

// German texts address the reader with "du". The formal forms must not come back.
const FORMAL = /(?<![\p{L}])(Sie|Ihr|Ihre|Ihren|Ihrem|Ihrer|Ihres|Ihnen)(?![\p{L}])/u

describe('German texts use the informal address', () => {
  it('contains no "Sie" or "Ihr" forms', () => {
    const formal = Object.entries(translations.de as Record<string, string>)
      .filter(([, text]) => FORMAL.test(text))
      .map(([key]) => key)
    expect(formal).toEqual([])
  })
})
