document.addEventListener('DOMContentLoaded', () => {

    const CART_STORAGE_KEY = 'cafeNightCart';
    const cartCountElement = document.getElementById('cart-count');

    // --- HELPER FUNCTIONS ---
    const getCartFromStorage = () => {
        try {
            const storedCart = localStorage.getItem(CART_STORAGE_KEY);
            return storedCart ? JSON.parse(storedCart) : [];
        } catch (e) {
            console.error("Lỗi khi đọc giỏ hàng từ LocalStorage:", e);
            return [];
        }
    };

    const saveCartToStorage = (cart) => {
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
        } catch (e) {
            console.error("Lỗi khi lưu giỏ hàng vào LocalStorage:", e);
        }
    };

    const updateCartDisplay = (count) => {
        if (cartCountElement) {
            cartCountElement.textContent = count;
            if (count > 0) {
                cartCountElement.classList.remove('hidden');
                cartCountElement.classList.add('flex');
            } else {
                cartCountElement.classList.remove('flex');
                cartCountElement.classList.add('hidden');
            }
        }
    };

    // --- Xử lý Thêm vào Giỏ hàng ---
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    let cartItems = getCartFromStorage();
    let initialCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    updateCartDisplay(initialCartCount); 

    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault(); 
            e.stopPropagation();

            const productId = button.getAttribute('data-product-id');
            const productName = button.getAttribute('data-product-name');
            const price = parseInt(button.getAttribute('data-price')) || 0; 
            const image = button.getAttribute('data-product-image') || 'https://picsum.photos/50/50?random=' + productId; 
            
            const defaultOptions = 'Size M, Thường';

            const existingItem = cartItems.find(item => item.id == productId);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cartItems.push({ 
                    id: productId, 
                    name: productName, 
                    price: price, 
                    quantity: 1, 
                    options: defaultOptions, 
                    image: image
                });
            }

            saveCartToStorage(cartItems);

            initialCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
            updateCartDisplay(initialCartCount);
            
            button.classList.add('ring-2', 'ring-primary', 'ring-offset-2', 'ring-offset-surface-dark');
            setTimeout(() => {
                button.classList.remove('ring-2', 'ring-primary', 'ring-offset-2', 'ring-offset-surface-dark');
            }, 500);
        });
    });

    updateCartDisplay(initialCartCount);
});