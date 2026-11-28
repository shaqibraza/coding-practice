const products = [
    { id: 1, name: "Laptop", price: 60000, category: "electronics", inStock: true },
    { id: 2, name: "Phone", price: 25000, category: "electronics", inStock: false },
    { id: 3, name: "Shoes", price: 3000, category: "fashion", inStock: true },
    { id: 4, name: "Keyboard", price: 2000, category: "electronics", inStock: true },
    { id: 5, name: "Watch", price: 5000, category: "fashion", inStock: true }
];

function filterProducts(products, filters) {
    const result = [];
    const { category, maxPrice, search, sort, page = 1, limit = 10 } = filters;

    for(const product of products){
        if(product.inStock && 
            (!category || product.category === category) && 
            (maxPrice === undefined || product.price <= maxPrice) && 
            (!search || product.name.toLowerCase().includes(search.toLowerCase()))){

            result.push(product);
        }
    }

    if(sort === "asc"){
        result.sort((a, b) => a.price - b.price);
    }else if(sort === "desc"){
        result.sort((a, b) => b.price - a.price);
    }

    const start = (page - 1) * limit;
    const end = start + limit;

    const data = result.slice(start, end);

    const totalPages = Math.ceil(result.length / limit);

    return {
        data,
        total: result.length,
        page,
        limit,
        totalPages,
    };
}

console.log(filterProducts(products, {
    category: "electronics",
    maxPrice: 30000
}));