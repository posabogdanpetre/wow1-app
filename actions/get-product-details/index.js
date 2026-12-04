// TODO: Replace MOCK_DATA with a real API call.
// See the TODO block below the handler for endpoint details.
const MOCK_DATA = [
    {
        name: 'Pantofi alergare trail barbati Hoka Challenger 8 Wide SS 2026',
        description: "Wide-fit men's trail running shoes from Hoka.",
        image_url: 'https://media.sportguru.ro/media/catalog/product/1/_/1_62d9fdfd-b14b-41ee-b5c6-3429a1bded29_1_1.jpg?width=304&height=219&store=default&image-type=small_image',
        price: 'From 667.25 Lei',
        category: 'Pantofi alergare'
    },
    {
        name: 'Pantofi alergare trail barbati Hoka Rocket X Trail',
        description: "Performance men's trail running shoes from Hoka.",
        image_url: 'https://media.sportguru.ro/media/catalog/product/1/1/1176330-nzn_1_1__1.jpg?width=304&height=219&store=default&image-type=small_image',
        price: 'From 998.75 Lei',
        category: 'Pantofi alergare'
    },
    {
        name: 'Pantofi alergare dama Hoka Skyward X 2',
        description: "Women's max-cushion running shoes from Hoka.",
        image_url: 'https://media.sportguru.ro/media/catalog/product/1/1/1171926-bssm_1_1.jpg?width=304&height=219&store=default&image-type=small_image',
        price: 'From 1,024.25 Lei',
        category: 'Pantofi alergare'
    },
    {
        name: 'Pantofi alergare barbati Nike Vomero Premium SS 2026',
        description: "Premium men's road running shoes from Nike.",
        image_url: 'https://media.sportguru.ro/media/catalog/product/n/i/nike_vomero_premium_adidas_2.jpg?width=304&height=219&store=default&image-type=small_image',
        price: 'From 1,067.00 Lei',
        category: 'Pantofi alergare'
    },
    {
        name: 'Ceas Garmin Forerunner 170 Music',
        description: 'GPS running smartwatch with onboard music storage.',
        image_url: 'https://media.sportguru.ro/media/catalog/product/0/1/010-03920-11_1__1.jpg?width=304&height=219&store=default&image-type=small_image',
        price: 'From 1,789.00 Lei',
        category: 'Ceasuri sport'
    },
    {
        name: 'Ceas Huawei Watch Fit 5 Pro',
        description: 'Fitness smartwatch with activity and health tracking.',
        image_url: 'https://media.sportguru.ro/media/catalog/product/f/i/fit_5_pro_orange_1_1.jpg?width=304&height=219&store=default&image-type=small_image',
        price: 'From 1,399.00 Lei',
        category: 'Ceasuri sport'
    },
    {
        name: 'Ceas Garmin Quatix 8 Pro AMOLED - 47 mm',
        description: 'Premium multisport AMOLED GPS smartwatch.',
        image_url: 'https://media.sportguru.ro/media/catalog/product/c/1/c18cd661-b6b1-4283-9792-5512d4e8b8b7_1_1.jpg?width=304&height=219&store=default&image-type=small_image',
        price: 'From 5,899.00 Lei',
        category: 'Ceasuri sport'
    }
]

module.exports = async ({ name = '' }) => {
    if (!name || typeof name !== 'string' || !name.trim()) {
        return {
            content: [{ type: 'text', text: 'Please provide a product name to retrieve details for.' }]
        }
    }

    const query = name.trim().toLowerCase()
    let item = MOCK_DATA.find((p) => p.name.toLowerCase() === query)
    if (!item) {
        item = MOCK_DATA.find((p) => p.name.toLowerCase().includes(query))
    }

    if (!item) {
        // Not found — return content only (no structuredContent) so the widget shows its empty state.
        return {
            content: [{ type: 'text', text: `No product found matching: ${name}` }]
        }
    }

    const summary = `${item.name} — ${item.price}. ${item.description} Category: ${item.category}.`
    return {
        content: [{ type: 'text', text: summary }],
        // structuredContent — flat single-object detail shape (widget reads sc directly, no wrapper key)
        structuredContent: {
            name: item.name,
            description: item.description,
            price: item.price,
            category: item.category,
            image_url: item.image_url
        }
    }
}

/*
 * TODO: Replace MOCK_DATA with a real API call.
 *
 * Suggested endpoint pattern (update based on actual site API):
 *   GET ${process.env.API_BASE_URL}/products?name=${encodeURIComponent(name)}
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
 *     `${process.env.API_BASE_URL}/products?name=${encodeURIComponent(name)}`,
 *     { headers: { 'Authorization': `Bearer ${process.env.API_KEY}` } }
 *   )
 *   if (!res.ok) throw new Error(`API error: ${res.status}`)
 *   return await res.json()
 */
