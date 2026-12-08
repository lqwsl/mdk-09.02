interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
    description?: string;
}

interface Page<T> {
    items: T[];
    total: number;
    page: number;
    pageSize: number;
}

type ProductCard = Pick<Product, "id" | "name" | "price">;
type ProductCreate = Omit<Product, "id">;
type ProductPatch = Partial<Pick<Product, "name" | "price" | "description">>;

type CategoryName = "peripherals" | "monitors";

const categoryTitles: Record<CategoryName, string> = {
    peripherals: "Периферия",
    monitors: "Мониторы"
};

function firstItem<T>(list: T[]): T | undefined {
    return list[0];
}

function getProperty<T, K extends keyof T>(item: T, key: K): T[K] {
    return item[key];
}

function makePage<T>(list: T[], page = 1, pageSize = 2): Page<T> {
    const start = (page - 1) * pageSize;
    return {
        items: list.slice(start, start + pageSize),
        total: list.length,
        page,
        pageSize
    };
}

function makeProduct(data: ProductCreate, id: number): Product {
    return {
        id,
        name: data.name,
        price: data.price,
        category: data.category,
        description: data.description
    };
}

function updateProduct(product: Product, changes: ProductPatch): Product {
    return {
        ...product,
        name: changes.name ?? product.name,
        price: changes.price ?? product.price,
        description: changes.description ?? product.description
    };
}

const catalog: Product[] = [
    makeProduct(
        { name: "Мышь", price: 1500, category: categoryTitles.peripherals },
        1
    ),
    makeProduct(
        { name: "Монитор", price: 20000, category: categoryTitles.monitors },
        2
    )
];

catalog[0] = updateProduct(catalog[0], { price: 1600, description: "Беспроводная" });

const first = firstItem(catalog);
const firstName = first ? getProperty(first, "name") : "Пусто";

const cards: ProductCard[] = catalog.map(product => ({
    id: product.id,
    name: product.name,
    price: product.price
}));

const pageOne = makePage(cards, 1, 2);

const output = document.querySelector<HTMLElement>("#output");
if (output) {
    output.textContent = [
        `Первый товар: ${firstName}`,
        `Категория: ${categoryTitles.peripherals}`,
        `Страница: ${JSON.stringify(pageOne.items, null, 2)}`
    ].join("\n");
}