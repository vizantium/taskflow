import {BaseScraper, ScrapedProduct} from "./base.scraper";
import puppeteer from "puppeteer";

export class EnterScraper extends BaseScraper {
    constructor() {
        super('enter', 'https://enter.online');
    }

    async scrapeProducts(query: string): Promise<ScrapedProduct[]> {
        console.log(`🕷️  Scraping ${this.storeName} for: ${query}`);

        const browser = await puppeteer.launch({headless: false, args: [
            '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-blink-features=AutomationControlled'
            ]});

        try {
            const page = await browser.newPage();
            /*TODO: RESOLVE problem with deprecated method*/

            // await page.setUserAgent(
            //     'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            //     {
            //         brands: [
            //             { brand: 'Google Chrome', version: '120' },
            //             { brand: 'Chromium', version: '120' },
            //             { brand: 'Not:A-Brand', version: '99' }
            //         ],
            //         fullVersion: '120.0.0.0',
            //         platform: 'Windows',
            //         platformVersion: '10.0.0',
            //         architecture: 'x86',
            //         model: '',
            //         mobile: false
            //     }
            // );
            // await page.setViewport({ width: 1920, height: 1080 });

            const searchUrl = `${this.baseUrl}/search?q=${encodeURIComponent(query)}`;
            console.log(`Opening: ${searchUrl}`);

            await page.goto(searchUrl, {
                waitUntil: 'networkidle2',
                timeout: 30000
            });

            await page.waitForSelector('.product-card', { timeout: 10000 });

            console.log('Page loaded, extracting data...');
            const products = await page.evaluate(() => {

                const cards = document.querySelectorAll('.product-card');
                const results: any[] = [];

                cards.forEach((card) => {
                    try {

                        const titleEl = card.querySelector('.product-title');
                        const title = titleEl?.textContent?.trim() || '';


                        const priceEl = card.querySelector('.card-footer .fw-bold span.fs-18') ||
                            card.querySelector('.card-footer .fw-bold span.fs-sm-20');
                        const priceText = priceEl?.textContent?.trim() || '0';


                        const linkEl = card.querySelector('a.stretched-link');
                        const link = linkEl?.getAttribute('href') || '';


                        const imgEl = card.querySelector('.product-img img');
                        const image = imgEl?.getAttribute('src') || '';


                        const descEl = card.querySelector('.product-desc');
                        const description = descEl?.textContent?.trim() || '';

                        const outOfStock = card.classList.contains('out-of-stock');

                        if (title && link) {
                            results.push({
                                name: `${title} ${description}`.trim(),
                                price: priceText,
                                url: link,
                                imageUrl: image,
                                inStock: !outOfStock
                            });
                        }
                    } catch (err) {
                        console.error('Error parsing product card:', err);
                    }
                });

                return results;
            });

            console.log(`Found ${products.length} products`);

            const normalized = products.map(p => ({
                name: p.name,
                brand: this.extractBrand(p.name),
                price: this.normalizePrice(p.price),
                url: p.url.startsWith('http') ? p.url : `${this.baseUrl}${p.url}`,
                imageUrl: p.imageUrl,
                inStock: p.inStock
            }));

            console.log('\nSample products:');
            normalized.slice(0, 3).forEach((p, i) => {
                console.log(`\n${i + 1}. ${p.name}`);
                console.log(`   ${p.price} MDL`);
                console.log(`    ${p.brand || 'Unknown'}`);
                console.log(`   ${p.inStock ? '✅ In stock' : '❌ Out of stock'}`);
            });

            return normalized;
        } catch (error) {
            console.error('Scraping error:', error);
            throw error;
        } finally {
            await browser.close();
        }
    }

}