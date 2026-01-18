export interface ScrapedProduct {
    name: string
    brand?: string
    price: string | number
    url: string
    imageUrl?: string
    inStock: boolean
}

export abstract class BaseScraper {
    protected storeName: string
    protected baseUrl: string

    constructor(storeName: string, baseUrl: string) {
        this.storeName = storeName
        this.baseUrl = baseUrl
    }

    abstract scrapeProducts(query: string): Promise<ScrapedProduct[]>;

    protected delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    protected normalizePrice(priceText: string): number {
        const cleaned = priceText.replace(/[^\d]/g, '');
        return parseFloat(cleaned) || 0;
    }

    protected extractBrand(productName: string): string | undefined {
        const popularBrands = [
            'Apple', 'Samsung', 'Xiaomi', 'Huawei', 'OnePlus',
            'Google', 'Motorola', 'Realme', 'Oppo', 'Vivo',
            'Nokia', 'Sony', 'Honor', 'Poco', 'Asus',
            'ZTE', 'Tecno', 'Infinix', 'Lenovo', 'LG'
        ];

        const lowerName = productName.toLowerCase();

        for (const brand of popularBrands) {
            if (lowerName.includes(brand.toLowerCase())) {
                return brand;
            }
        }

        const firstWord = productName.split(' ')[0];
        if (firstWord.length > 2 && /^[A-Z]/.test(firstWord)) {
            return firstWord;
        }

        return undefined;
    }

}