const products = [
    { id: 1, name: "Хлеб", price: 50 },
    { id: 2, name: "Молоко", price: 90 },
    { id: 3, name: "Шоколад", price: 110 }
];

let total = 0;

const productList = document.getElementById('product-list');
const cartItems = document.getElementById('cart-items');
const totalPrice = document.getElementById('total-price');

// Генерируем карточки товаров
products.forEach(p => {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
        <h3>${p.name}</h3>
        <p>${p.price} руб.</p>
        <button onclick="buy(${p.price}, '${p.name}')">Купить</button>
    `;
    productList.appendChild(div);
});

// Функция покупки
function buy(price, name) {
    total += price;
    totalPrice.innerText = total;
    
    const li = document.createElement('li');
    li.innerText = name;
    cartItems.appendChild(li);
}