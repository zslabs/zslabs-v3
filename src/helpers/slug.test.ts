import { describe, expect, test } from 'vitest'

import { createSlugger, headingText, slugify } from './slug'

describe('slugify', () => {
  test('turns heading text into a lowercase hyphen id', () => {
    expect(slugify('Hello World')).toBe('hello-world')
  })

  test('strips punctuation and collapses repeated hyphens', () => {
    expect(slugify('Hello, World!')).toBe('hello-world')
    expect(slugify('A--B')).toBe('a-b')
  })
})

describe('createSlugger', () => {
  test('keeps the first id and suffixes later duplicates', () => {
    const slug = createSlugger()

    expect(slug('Original')).toBe('original')
    expect(slug('With Mixin')).toBe('with-mixin')
    expect(slug('Original')).toBe('original-1')
    expect(slug('Original')).toBe('original-2')
  })
})

describe('headingText', () => {
  test('reads nested heading children as a single string', () => {
    expect(headingText(['Hello ', 'World'])).toBe('Hello World')
  })
})
