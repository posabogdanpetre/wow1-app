const handler = require('../../actions/find-store/index.js')

describe('find_store handler', () => {
    test('returns content block shape on happy path', async () => {
        const out = await handler({ address: 'Bucuresti' })
        expect(out).toHaveProperty('content')
        expect(Array.isArray(out.content)).toBe(true)
        expect(out.content[0]).toMatchObject({ type: 'text', text: expect.any(String) })
    })

    test('"Find a SportGuru store near me" returns store locations', async () => {
        const out = await handler({})
        expect(out.structuredContent.stores.length).toBeGreaterThan(0)
    })

    test('structuredContent is a plain object, not a bare array', async () => {
        const out = await handler({ address: 'Bucuresti' })
        expect(typeof out.structuredContent).toBe('object')
        expect(Array.isArray(out.structuredContent)).toBe(false)
        expect(Array.isArray(out.structuredContent.stores)).toBe(true)
    })

    test('returns all stores when no address is provided', async () => {
        const out = await handler({})
        expect(out.structuredContent.stores.length).toBe(2)
        expect(out.content[0].text).toMatch(/found 2/i)
    })

    test('filters stores by address substring', async () => {
        const out = await handler({ address: 'Pipera' })
        expect(out.structuredContent.stores.length).toBe(1)
        expect(out.structuredContent.stores[0].name).toBe('SportGuru Pipera')
    })

    test('returns no results for an unmatched city', async () => {
        const out = await handler({ address: 'Cluj' })
        expect(out.structuredContent.stores.length).toBe(0)
        expect(out.content[0].text).toMatch(/no .*stores? found/i)
    })
})
