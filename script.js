
const timeElement = document.getElementById('render-time');
const now = new Date();
const timeString = now.toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit', 
    second: '2-digit', 
    hour12: true 
});
timeElement.textContent = `Rendering time of this page ${timeString}`;


async function fetchAndRenderProducts() {
    const productListElement = document.getElementById('product-list');
    
    try {
        const response = await fetch('https://fakestoreapi.com/products?limit=10');
        const products = await response.json();

        products.forEach(product => {
           
            const cardHTML = `
                <div class="card">
                    <img src="${product.image}" alt="${product.title}" class="card-img">
                    <div class="card-title">${product.title}</div>
                    <div class="card-footer">
                        <div class="price">${product.price}</div>
                        <button class="btn-add">Add to cart</button>
                    </div>
                </div>
            `;
            productListElement.insertAdjacentHTML('beforeend', cardHTML);
        });

    } catch (error) {
        console.error('Error fetching data:', error);
        productListElement.innerHTML = '<p>เกิดข้อผิดพลาดในการโหลดข้อมูลสินค้า</p>';
    }
}

fetchAndRenderProducts();