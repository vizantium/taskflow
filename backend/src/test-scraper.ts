import { EnterScraper } from './scrapers/enter.scraper';

async function test() {
    console.log('🚀 Starting scraper test...\n');

    const scraper = new EnterScraper();

    try {
        const products = await scraper.scrapeProducts('iphone 17');

        console.log(`\n SUCCESS! Scraped ${products.length} products`);
        console.log(`\n Summary:`);
        console.log(`- In stock: ${products.filter(p => p.inStock).length}`);
        console.log(`- Out of stock: ${products.filter(p => !p.inStock).length}`);
        console.log(`- With brand: ${products.filter(p => p.brand).length}`);

        console.log(products)
    } catch (error) {
        console.error('\nERROR:', error);
    }
}

test();