const handler = require('../../actions/search-products/index.js')

describe('search_products handler', () => {
    test('returns content block shape on happy path', async () => {
        const out = await handler({})
        expect(out).toHaveProperty('content')
        expect(Array.isArray(out.content)).toBe(true)
        expect(out.content[0]).toMatchObject({ type: 'text', text: expect.any(String) })
    })

    test('"Show me some products" returns products', async () => {
        const out = await handler({})
        expect(out.structuredContent.products.length).toBeGreaterThan(0)
        expect(out.content[0].text.length).toBeGreaterThan(0)
    })

    test('structuredContent is a plain object, not a bare array', async () => {
        const out = await handler({})
        expect(typeof out.structuredContent).toBe('object')
        expect(Array.isArray(out.structuredContent)).toBe(false)
        expect(Array.isArray(out.structuredContent.products)).toBe(true)
    })

    test('filters by category', async () => {
        const out = await handler({ category: 'Ceasuri sport' })
        const products = out.structuredContent.products
        expect(products.length).toBeGreaterThan(0)
        expect(products.every((p) => p.category === 'Ceasuri sport')).toBe(true)
    })

    test('filters by free-text query against product name', async () => {
        const out = await handler({ query: 'Garmin' })
        const products = out.structuredContent.products
        expect(products.length).toBeGreaterThan(0)
        expect(products.every((p) => p.name.toLowerCase().includes('garmin'))).toBe(true)
    })

    test('returns no results for a non-matching query', async () => {
        const out = await handler({ query: 'zzz-no-such-product' })
        expect(out.structuredContent.products).toHaveLength(0)
        expect(out.content[0].text).toMatch(/no products/i)
    })
})
