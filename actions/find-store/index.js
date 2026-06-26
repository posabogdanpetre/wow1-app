// TODO: Replace MOCK_DATA with a real API call.
// See the TODO block below the handler for endpoint details.
const MOCK_DATA = [
    {
        name: 'SportGuru Unirii',
        address: 'Bulevardul Unirii nr. 69, Bucuresti',
        phone: '0374 050 029',
        hours: 'Mon-Fri: 10:00-20:00, Sat: 10:00-17:00'
    },
    {
        name: 'SportGuru Pipera',
        address: 'Soseaua Pipera nr. 44, Bucuresti',
        phone: '0374 992 999',
        hours: 'Mon-Fri: 10:00-19:00, Sat: 10:00-17:00'
    }
]

module.exports = async ({ address = '' }) => {
    const query = typeof address === 'string' ? address.trim() : ''

    const stores = query
        ? MOCK_DATA.filter((store) => (store.address || '').toLowerCase().includes(query.toLowerCase()))
        : MOCK_DATA

    let summary
    if (stores.length === 0) {
        summary = query
            ? `No SportGuru stores found near "${query}".`
            : 'No SportGuru stores available.'
    } else if (query) {
        summary = `Found ${stores.length} SportGuru store${stores.length === 1 ? '' : 's'} near "${query}": ${stores.map((s) => s.name).join(', ')}.`
    } else {
        summary = `Found ${stores.length} SportGuru store${stores.length === 1 ? '' : 's'}: ${stores.map((s) => s.name).join(', ')}.`
    }

    return {
        content: [{ type: 'text', text: summary }],
        // structuredContent.stores — bare array outputSchema; key derived from actionName "find_store"
        structuredContent: { stores }
    }
}

/*
 * TODO: Replace MOCK_DATA with a real API call.
 *
 * Suggested endpoint pattern (update based on actual site API):
 *   GET ${process.env.API_BASE_URL}/stores?city=${address}
 *
 * Environment variables to configure:
 *   API_BASE_URL   Base URL of the website's API
 *   API_KEY        API key if required (add to .env and app.config.yaml)
 *
 * Authentication: check the website's developer docs or network requests
 *   captured during browsing for the correct auth header pattern.
 *
 * Example fetch:
 *   const res = await fetch(
 *     `${process.env.API_BASE_URL}/stores?city=${encodeURIComponent(address)}`,
 *     { headers: { 'Authorization': `Bearer ${process.env.API_KEY}` } }
 *   )
 *   if (!res.ok) throw new Error(`API error: ${res.status}`)
 *   return await res.json()
 */
