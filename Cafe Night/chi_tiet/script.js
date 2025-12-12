document.addEventListener('DOMContentLoaded', () => {

    // --- DỮ LIỆU SẢN PHẨM MẪU (Giả lập từ Database) ---
    // Giả sử trang này luôn hiển thị sản phẩm "Cà phê Muối Night"
    const BASE_PRODUCT = {
        id: 'cpmn001',
        name: 'Cà phê Muối Night',
        basePrice: 45000,
        description: 'Sự kết hợp hoàn hảo giữa vị đắng đậm đà của cà phê Robusta rang mộc và lớp kem muối béo ngậy, mặn mà đặc trưng. Một thức uống đánh thức mọi giác quan trong đêm.',
        rating: 4.8,
        ratingCount: 120,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMEMCJyjEhYMwt4Cu-VG5D78eTt5snNEIOp_qpPoEIiEmZAUNH0lwL7x8Z6PclFCLDrR8l5Y5gknrGaSKCOQgYnOJgj5TJx46eABZ6bgAeWXNSr3iVp9_BO7KOwuasZwidsTPwKaaFq1qoWutwuHkSIac3h_vuNGvgY6vXKMrdskNojR-xTZQuhlmHDNV6J78yeghen1Ez5B-v8YANUoFqwfRPxeFMjhZoIHBYCu5EuUvJrEzxm_PUaF7OTIOmJX2vdUq_O8DdfrCz'
    };

    // --- CÁC BIẾN TRẠNG THÁI ---
    let currentPrice = BASE_PRODUCT.basePrice;
    let quantity = 1;
    let sizeModifier = 0; // Giá tiền cộng thêm từ size
    let toppingModifier = 0; // Giá tiền cộng thêm từ topping
    let isFavorite = false;

    // --- CÁC PHẦN TỬ DOM ---
    const finalPriceElement = document.getElementById('final-price');
    const quantityInput = document.getElementById('quantity-input');
    const btnQtyPlus = document.getElementById('btn-qty-plus');
    const btnQtyMinus = document.getElementById('btn-qty-minus');
    const sizeOptions = document.querySelectorAll('.option-size');
    const toppingOptions = document.querySelectorAll('.option-topping');
    const favoriteBtn = document.getElementById('favorite-btn');
    const writeReviewBtn = document.getElementById('write-review-btn');
    const addToCartBtn = document.getElementById('add-to-cart-btn');

    // --- HÀM HỖ TRỢ ---

    // Định dạng tiền tệ: 45000 -> 45.000đ
    const formatCurrency = (amount) => {
        return amount.toLocaleString('vi-VN') + 'đ';
    };

    // Cập nhật tổng giá cuối cùng
    const updateFinalPrice = () => {
        // Tổng giá chưa nhân số lượng
        const singleItemPrice = BASE_PRODUCT.basePrice + sizeModifier + toppingModifier;
        
        // Tổng giá đã nhân số lượng
        currentPrice = singleItemPrice * quantity;
        
        finalPriceElement.textContent = formatCurrency(currentPrice);
        
        // Cập nhật nút Giỏ hàng
        addToCartBtn.querySelector('#final-price').textContent = formatCurrency(currentPrice);
    };

    // --- LOGIC CHỨC NĂNG CƠ BẢN ---
    
    // 1. Logic Tăng/Giảm Số lượng
    btnQtyPlus.addEventListener('click', () => {
        quantity = Math.min(100, quantity + 1); // Giới hạn max 100
        quantityInput.value = quantity;
        updateFinalPrice();
    });

    btnQtyMinus.addEventListener('click', () => {
        quantity = Math.max(1, quantity - 1); // Giới hạn min 1
        quantityInput.value = quantity;
        updateFinalPrice();
    });
    
    // 2. Logic Kích thước (Size)
    sizeOptions.forEach(input => {
        input.addEventListener('change', (e) => {
            // Lấy giá trị cộng thêm từ thuộc tính data-
            sizeModifier = parseInt(e.target.getAttribute('data-price-modifier'));
            console.log(`Size đã chọn: ${e.target.value}. Giá cộng thêm: ${formatCurrency(sizeModifier)}`);
            updateFinalPrice();
        });
    });

    // 3. Logic Thêm Topping (Checkbox)
    toppingOptions.forEach(input => {
        input.addEventListener('change', () => {
            // Tính lại tổng tiền cộng thêm từ tất cả topping đã chọn
            toppingModifier = 0;
            document.querySelectorAll('.option-topping:checked').forEach(checkedTopping => {
                toppingModifier += parseInt(checkedTopping.getAttribute('data-topping-price'));
            });
            console.log(`Tổng giá topping: ${formatCurrency(toppingModifier)}`);
            updateFinalPrice();
        });
    });
    
    // 4. Logic Độ ngọt (Sugar) - Không ảnh hưởng đến giá
    document.querySelectorAll('.option-sugar').forEach(input => {
        input.addEventListener('change', (e) => {
            console.log(`Độ ngọt đã chọn: ${e.target.value}`);
            // Logic có thể dùng để lưu vào giỏ hàng, nhưng không thay đổi giá
        });
    });
    
    // 5. Logic Nút Yêu thích (Favorite)
    favoriteBtn.addEventListener('click', () => {
        isFavorite = !isFavorite;
        
        if (isFavorite) {
            favoriteBtn.classList.replace('text-text-secondary', 'text-red-500');
            favoriteBtn.classList.replace('hover:text-red-500', 'hover:text-red-600');
            favoriteBtn.querySelector('span').classList.add('font-variation-settings-fill'); // Hiển thị trái tim đặc
            alert(`${BASE_PRODUCT.name} đã được thêm vào danh sách yêu thích!`);
        } else {
            favoriteBtn.classList.replace('text-red-500', 'text-text-secondary');
            favoriteBtn.classList.replace('hover:text-red-600', 'hover:text-red-500');
            favoriteBtn.querySelector('span').classList.remove('font-variation-settings-fill'); // Hiển thị trái tim rỗng
            alert(`${BASE_PRODUCT.name} đã bị xóa khỏi danh sách yêu thích.`);
        }
    });

    // 6. Logic Nút Viết đánh giá (Giả lập)
    writeReviewBtn.addEventListener('click', () => {
        alert('Chức năng "Viết đánh giá" sẽ mở form nhập liệu. (Đang giả lập)');
        // Bạn có thể thêm code hiển thị modal/form ở đây
    });

    // 7. Logic Nút Thêm vào giỏ hàng (Giả lập)
    addToCartBtn.addEventListener('click', () => {
        const selectedToppings = Array.from(document.querySelectorAll('.option-topping:checked'))
                                     .map(t => t.value);
                                     
        const orderDetails = {
            id: BASE_PRODUCT.id,
            name: BASE_PRODUCT.name,
            quantity: quantity,
            pricePerUnit: BASE_PRODUCT.basePrice + sizeModifier + toppingModifier,
            totalPrice: currentPrice,
            size: document.querySelector('.option-size:checked').value,
            sugar: document.querySelector('.option-sugar:checked').value,
            toppings: selectedToppings.length > 0 ? selectedToppings.join(', ') : 'Không',
        };

        console.log("Đơn hàng đã thêm:", orderDetails);
        alert(`Đã thêm ${quantity} x ${BASE_PRODUCT.name} vào giỏ hàng. Tổng tiền: ${formatCurrency(currentPrice)}`);
        // Logic thực tế sẽ lưu orderDetails vào localStorage hoặc gửi lên Server
    });
    
    // --- KHỞI TẠO DỮ LIỆU BAN ĐẦU ---
    
    // Cập nhật thông tin chi tiết ban đầu từ BASE_PRODUCT (nếu cần)
    document.getElementById('product-name').textContent = BASE_PRODUCT.name;
    document.getElementById('product-name-breadcrumb').textContent = BASE_PRODUCT.name;
    document.getElementById('base-price').textContent = formatCurrency(BASE_PRODUCT.basePrice);
    document.getElementById('product-description').textContent = BASE_PRODUCT.description;
    document.getElementById('product-rating-count').textContent = `(${BASE_PRODUCT.ratingCount} đánh giá)`;
    document.getElementById('main-product-image').style.backgroundImage = `url('${BASE_PRODUCT.image}')`;
    
    // Cập nhật giá lần đầu
    updateFinalPrice();
});
 document.addEventListener('DOMContentLoaded', function () {
            // --- Mock Database ---
            const products = {
                'P001': {
                    name: 'Latte Đá Xay',
                    price: 45000,
                    description: 'Hương vị cà phê latte đậm đà được xay mịn cùng đá, mang lại cảm giác sảng khoái, mát lạnh tức thì.',
                    rating: 4.8,
                    ratingCount: 120,
                    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUQvY7i3w4AewJ7-77BhhbPPCUAXvWIRgfibkpxcAq1Iyq6F-BbSLsRFdDT6Qy3zS2XhkpnvLj_cqUL5YFwp52hCrAA_CjfIQEDsn_cCJreYtX_PcIp6g_bOHNF5Peg8A7Gqtwq3fNVSfiLdP8uk69B7sDbSWzO2JtQdZ_YWBLu1Uw5oTA8j_yt-2mpta_hxIWIpGjO4x2ZAT6jJKNM0soSGDgATOBebQFasvKA7D-mYO5MbQTmF2vhWbzjb3dgByahUirCt5rOmst'
                },
                'P002': {
                    name: 'Bánh Croissant',
                    price: 35000,
                    description: 'Vỏ bánh ngàn lớp giòn tan, thơm lừng mùi bơ hảo hạng. Một lựa chọn tuyệt vời cho bữa sáng hoặc bữa ăn nhẹ trong ngày.',
                    rating: 4.9,
                    ratingCount: 85,
                    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_9xhD6ITSLFgXfH-fTdEVsNo42vi8b6kjSk19XXXcKaqU3xU3W2faSj0hc2Ww6KijKkMNrakVe4q9Od_Pfd-a_sAWBHlFAD-Fvdlr59BvFAmBVov7AtFmi0tNuQ0zYEvdIQHZ3YV_gG0bWJJWBwVmIXtgGxrn9PAAx4i4c9CzDkdRouMnyxVp2z0We2wYvlU8D-y1T0HkfAc-dYd1vs8gqUrrBfJv9k_HTPCbrCcVzhMzZ5hGn6slammoHTOeDlxGYA4MyNyUlX9f'
                },
                'P003': {
                    name: 'Espresso Đậm Đà',
                    price: 40000,
                    description: 'Một shot espresso nguyên chất được chiết xuất từ những hạt cà phê Arabica chọn lọc, mang đến hương vị đậm đà và tinh tế.',
                    rating: 5.0,
                    ratingCount: 200,
                    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGtb6ix76xzZl6NWvFcw0HRGJgfxlSG4zL7PG4Iw1wsCxPtLP0fPk0FcKkvyJLdaPxyWC_7N63rbZPc2xSk-eVpe_4WYbOQv2Q6Y1RT7XbXFoLKZ_Uoo0xU0I9Q9ZYB_zqeAjgoxTTvASFCuhdklsD35LsFlEEu41mGN_zv61-2S7l6RqewTA4aX53n2ayEUPtISGLR87aGCk8YPSKdmsIV-Iwuj5UqYJiO6OKXUuewgJjEE0SyZJww6JMOUqqj3nNYGS98gBGHJvN'
                },
                'P004': {
                    name: 'Trà Đào Cam Sả',
                    price: 50000,
                    description: 'Sự kết hợp tươi mát giữa trà đen, những miếng đào mọng nước, vị chua dịu của cam và hương thơm nồng ấm của sả.',
                    rating: 4.7,
                    ratingCount: 98,
                    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZUE8XAW17SIDj7sjJQhqU6svewoTIrXa40MRrdWaRnzkHY5h1HJGmYP0s_he5sCZwuCt7FdgIEkJeIkvYlr3rRuW0d7vJcvnS2969hBuYzcYl_oqdQHIKkiNu4oGUWD6tZbt1IvMbAidKw5xq383tA45WBfBsvFtopg9Ohr1FyN5nkqXxq7i-qgQ6OVe6cc66haNRcTThjhIVo-HRIsAymHHfMFU9OsXMUbDtlVIKx4hKvX_2IVoV8HNYBAEZJk5ak0mRmyl2_sAg'
                },
                'P005': {
                    name: 'Bánh Tiramisu',
                    price: 55000,
                    description: 'Chiếc bánh mềm mịn, hòa quyện giữa vị đắng nhẹ của cà phê, rượu rum và vị béo ngậy của kem phô mai mascarpone.',
                    rating: 4.9,
                    ratingCount: 156,
                    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtuBhQWzpetiI4AaCVbwvTZJRNr-dABf4L45WjGpQpkNY8c_FQxYvP5uifXLe05vaamMkRzQo3H_aj_jedzaZdtHR-b3Rq9IlMGpv1OatoTktQ18eJxahscK89yEOMzGC8A_CvXA5GmpqsdxvVwiy4nhfR5kRJ2zFvioG--77X-8EkbyWE8EvpDAa4-PAcH7EzBqdYX-vcCoOm77wE1qJedsvOo-VL4OcFBhmTbE2eR6LK_vCsA-HHNFcQA-JjgNGJv9Osy4hfyRMg'
                },
                'P006': {
                    name: 'Sinh tố Bơ',
                    price: 60000,
                    description: 'Sinh tố bơ sánh mịn, béo ngậy tự nhiên, được làm từ những trái bơ sáp tươi ngon nhất, bổ sung năng lượng cho ngày dài.',
                    rating: 4.6,
                    ratingCount: 76,
                    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAf79njUGAwVtvwWcbNQCBMaX1bFUFQ8N7Hsqz2Ny3_YAm2thmjzD4YXwN2AVjc9mwXwAHd2bmiH8pFHrGBmNcgJoE5qUB5pP5NNDc2pAz4FrdZKmP-xiRfN5SQIdwpkkyg6jDURsTrWZ8ahcf0TWPboRB6BjPo7Pxs3nF8KHclHvcKnqaVSuB9sKn0nh3EBVXAr5sqX4x0BhmVLJAiAp-9xgW-eauevhK6KQz2x2pjEFadhwvQaX_Z8ZtSkjjKjBrNFAeLTaOvVqiF'
                },
                'P007': {
                    name: 'Cà phê Sữa',
                    price: 35000,
                    description: 'Hương vị cà phê phin truyền thống của Việt Nam, kết hợp hoàn hảo giữa vị đắng của cà phê và vị ngọt béo của sữa đặc.',
                    rating: 4.9,
                    ratingCount: 340,
                    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvH6XHIYsGvaPHY8eUowfqCvYu5ish9TEB0K27XyxaWYcp5zNkaDMv1t7Jqd9kNcSBLIrocVXEkEZOkIRid2ptBKTjKZElV6-e5P0qw6QK9UfOGJcAmHNovhXKnJOEX35wKbtsvqeh5szsrW6YYmOXlhfuq7mlecuJK1iZTbZ1w4NgTHpMI64VPiU7HoneWFpbK_6qgoN6F5pmCiHs824u7n9NrV7cy7iSBmmI1HWNhDyUKC33ivjriW7D2XSl51D_iqdo1pSo_hk1'
                },
                'P008': {
                    name: 'Trà Chanh Tươi',
                    price: 40000,
                    description: 'Thức uống giải nhiệt kinh điển với vị chua thanh của chanh tươi và vị chát nhẹ của trà, mang lại sự tỉnh táo và sảng khoái.',
                    rating: 4.5,
                    ratingCount: 112,
                    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXp-0WahkqvBe2lhHjsGxswBB8SMYdmj0IdqezK1noz3LAIALBgjrJH0IsLUnfWpuZrfsX0JO75DBIGmmFNvQFArfcfUoFeqwUu-bMiBk6XoVas4HEET-b3WjX_miR3ZGDgLMzd1oiQWc2s4pwyncatVO10AcNL707ZOLXo2nQy6jvL8zhIkqo80RyJwut6B6r8t_60QZeoPD9ZYvRl3tsgpO_tl0NvJzdqE7TEk1Qyl711IBm10GHSkRgdlqYB5WW4tkPre26L8xr'
                },
                'P009': {
                    name: 'Sandwich Kẹp',
                    price: 45000,
                    description: 'Bữa ăn nhanh gọn nhưng đầy đủ dinh dưỡng với bánh mì sandwich, thịt nguội, phô mai, và rau xanh tươi mát.',
                    rating: 4.7,
                    ratingCount: 54,
                    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGcKwoJFhSGS-mWtl04jXgJU5KfWTiS9zQLe_8jYl336VboRFd3FRa838bDD72j0aLofB6aLT0ORs_KNINoWjAwgn9N1Uk0uanzKqXRZ9HY-ExOynA_pM1xzfNR2h0908CdUCJApCXqv-fPCZ6Wd63sfM1NhP8n1hfU5hEOhFKGlj2JT_MbayAUq0oQACl-clPnjbmKXRiPo_6EShHXdZ6xqagizntoUySPvvv0_r6-ZErwatz8mZkCmUNr0AtVaelhKjWDnOq8UMy'
                },
                'P-DEFAULT': {
                    name: 'Cà phê Muối Night',
                    price: 45000,
                    description: 'Sự kết hợp hoàn hảo giữa vị đắng đậm đà của cà phê Robusta rang mộc và lớp kem muối béo ngậy, mặn mà đặc trưng. Một thức uống đánh thức mọi giác quan trong đêm.',
                    rating: 4.8,
                    ratingCount: 120,
                    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtuBhQWzpetiI4AaCVbwvTZJRNr-dABf4L45WjGpQpkNY8c_FQxYvP5uifXLe05vaamMkRzQo3H_aj_jedzaZdtHR-b3Rq9IlMGpv1OatoTktQ18eJxahscK89yEOMzGC8A_CvXA5GmpqsdxvVwiy4nhfR5kRJ2zFvioG--77X-8EkbyWE8EvpDAa4-PAcH7EzBqdYX-vcCoOm77wE1qJedsvOo-VL4OcFBhmTbE2eR6LK_vCsA-HHNFcQA-JjgNGJv9Osy4hfyRMg'
                }
            };

            // --- Get Product ID from URL ---
            const urlParams = new URLSearchParams(window.location.search);
            const productId = urlParams.get('id');

            // --- Find Product Data ---
            // Use the found product or fall back to a default one if ID is invalid/not found
            const productData = products[productId] || products['P-DEFAULT'];

            // --- Update UI Elements ---
            if (productData) {
                const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

                // Update page title
                document.getElementById('page-title').textContent = `${productData.name} - Cafe Night`;

                // Update breadcrumb
                document.getElementById('product-name-breadcrumb').textContent = productData.name;

                // Update main product info
                document.getElementById('product-name').textContent = productData.name;
                document.getElementById('product-description').textContent = productData.description;
                document.getElementById('main-product-image').style.backgroundImage = `url('${productData.image}')`;
                
                // Update rating
                document.getElementById('product-rating-count').textContent = `(${productData.ratingCount} đánh giá)`;

                // Update price (this will also be handled by the existing price calculation script)
                const basePriceEl = document.getElementById('base-price');
                basePriceEl.textContent = formatCurrency(productData.price);
                basePriceEl.dataset.basePrice = productData.price; // Store base price for calculations

                // Trigger a recalculation of the final price in case the existing script needs it
                document.querySelector('input[name="size"]:checked').dispatchEvent(new Event('change'));
            }
        });