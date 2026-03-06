// Product Data
const products = [
    { id: 1, name: "Smartphone", category: "electronics", price: 15000, img: "https://via.placeholder.com/150" },
    { id: 2, name: "Laptop", category: "electronics", price: 50000, img: "https://via.placeholder.com/150" },
    { id: 3, name: "Headphones", category: "electronics", price: 2000, img: "https://via.placeholder.com/150" },
    { id: 4, name: "T-Shirt", category: "fashion", price: 500, img: "https://via.placeholder.com/150" },
    { id: 5, name: "Jeans", category: "fashion", price: 1200, img: "https://via.placeholder.com/150" },
    { id: 6, name: "Novel Book", category: "books", price: 300, img: "https://via.placeholder.com/150" },
    { id: 7, name: "Programming Book", category: "books", price: 800, img: "https://via.placeholder.com/150" }
];

let filtered = [...products];

// Display Products
function displayProducts(list, elementId) {
    const container = document.getElementById(elementId);
    container.innerHTML = "";

    list.forEach(p => {
        container.innerHTML += `
            <div class="product">
                <img src="${p.img}">
                <h3>${p.name}</h3>
                <p>₹${p.price}</p>
                <p>${p.category}</p>
            </div>
        `;
    });
}

// Filter Function
function filterProducts() {
    const search = document.getElementById("search").value.toLowerCase();
    const category = document.getElementById("category").value;
    const sort = document.getElementById("sort").value;

    filtered = products.filter(p => {
        return (
            p.name.toLowerCase().includes(search) &&
            (category === "all" || p.category === category)
        );
    });

    // Sorting
    if (sort === "low") filtered.sort((a, b) => a.price - b.price);
    if (sort === "high") filtered.sort((a, b) => b.price - a.price);

    displayProducts(filtered, "products");

    recommendProducts(search);
}

// Recommendation Logic
function recommendProducts(search) {
    let recommended = [];

    if (search.includes("phone") || search.includes("laptop")) {
        recommended = products.filter(p => p.category === "electronics");
    } else if (search.includes("shirt") || search.includes("jeans")) {
        recommended = products.filter(p => p.category === "fashion");
    } else if (search.includes("book")) {
        recommended = products.filter(p => p.category === "books");
    } else {
        recommended = products.slice(0, 3);
    }

    displayProducts(recommended, "recommend");
}

// Initial Load
displayProducts(products, "products");
displayProducts(products.slice(0,3), "recommend");