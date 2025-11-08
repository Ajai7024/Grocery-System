// Cart Management System
class CartManager {
    constructor() {
        this.cart = [];
        this.loadCart();
    }
    
    loadCart() {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
        }
    }
    
    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
        this.updateCartBadge();
    }
    
    addToCart(product, quantity = 1) {
        const existingItem = this.cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
            if (existingItem.quantity > product.stock) {
                alert(`Only ${product.stock} items available in stock!`);
                existingItem.quantity = product.stock;
            }
        } else {
            if (product.stock < quantity) {
                alert(`Only ${product.stock} items available in stock!`);
                quantity = product.stock;
            }
            this.cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                stock: product.stock,
                quantity: quantity
            });
        }
        
        this.saveCart();
        alert(`${product.name} added to cart!`);
    }
    
    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
    }
    
    updateQuantity(productId, quantity) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            if (quantity > item.stock) {
                alert(`Only ${item.stock} items available in stock!`);
                quantity = item.stock;
            }
            if (quantity <= 0) {
                this.removeFromCart(productId);
            } else {
                item.quantity = quantity;
                this.saveCart();
            }
        }
    }
    
    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
    
    formatPrice(price) {
        return '₹' + price.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }
    
    getCartCount() {
        return this.cart.reduce((count, item) => count + item.quantity, 0);
    }
    
    clearCart() {
        this.cart = [];
        this.saveCart();
    }
    
    updateCartBadge() {
        const badge = document.getElementById('cartBadge');
        if (badge) {
            badge.textContent = this.getCartCount();
        }
    }
}

// Product Management System
class ProductManager {
    constructor() {
        this.products = [];
        this.filteredProducts = [];
        this.currentUser = auth.getUser();
        this.cartManager = new CartManager();
        this.init();
    }
    
    init() {
        // Check authentication
        if (!auth.checkAuth()) return;
        
        // Initialize products
        this.loadProducts();
        
        // Setup UI
        this.setupUI();
        this.displayProducts();
        this.setupEventListeners();
        this.setupCartUI();
    }
    
    loadProducts() {
        const savedProducts = localStorage.getItem('products');
        if (savedProducts) {
            this.products = JSON.parse(savedProducts);
        } else {
            // Initialize with default products
            this.products = [
                {
                    id: 1,
                    name: 'Fresh Apples',
                    category: 'Fruits & Vegetables',
                    price: 2.99,
                    stock: 50,
                    description: 'Fresh and crisp red apples',
                    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400'
                },
                {
                    id: 2,
                    name: 'Bananas',
                    category: 'Fruits & Vegetables',
                    price: 1.99,
                    stock: 75,
                    description: 'Sweet and ripe bananas',
                    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400'
                },
                {
                    id: 3,
                    name: 'Whole Milk',
                    category: 'Dairy & Eggs',
                    price: 3.49,
                    stock: 30,
                    description: 'Fresh whole milk',
                    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400'
                },
                {
                    id: 4,
                    name: 'Fresh Bread',
                    category: 'Bakery',
                    price: 2.49,
                    stock: 40,
                    description: 'Freshly baked white bread',
                    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400'
                },
                {
                    id: 5,
                    name: 'Eggs (12 pack)',
                    category: 'Dairy & Eggs',
                    price: 4.99,
                    stock: 60,
                    description: 'Farm fresh eggs',
                    image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400'
                },
                {
                    id: 6,
                    name: 'Chicken Breast',
                    category: 'Meat & Seafood',
                    price: 8.99,
                    stock: 25,
                    description: 'Fresh chicken breast',
                    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400'
                },
                {
                    id: 7,
                    name: 'Orange Juice',
                    category: 'Beverages',
                    price: 3.99,
                    stock: 35,
                    description: '100% pure orange juice',
                    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400'
                },
                {
                    id: 8,
                    name: 'Potato Chips',
                    category: 'Snacks',
                    price: 2.99,
                    stock: 80,
                    description: 'Crispy potato chips',
                    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400'
                }
            ];
            this.saveProducts();
        }
        this.filteredProducts = [...this.products];
    }
    
    saveProducts() {
        localStorage.setItem('products', JSON.stringify(this.products));
    }
    
    setupUI() {
        // Display user info
        const userInfo = document.getElementById('userInfo');
        if (userInfo && this.currentUser) {
            userInfo.textContent = `Welcome, ${this.currentUser.name} (${this.currentUser.role})`;
        }
        
        // Show/hide add button based on role
        const addBtn = document.getElementById('addProductBtn');
        if (addBtn) {
            if (auth.isAdmin()) {
                addBtn.style.display = 'inline-flex';
            } else {
                addBtn.style.display = 'none';
            }
        }
        
        // Setup category filter
        this.setupCategoryFilter();
        
        // Show cart icon for users
        const cartIconContainer = document.getElementById('cartIconContainer');
        if (cartIconContainer && !auth.isAdmin()) {
            cartIconContainer.style.display = 'block';
        }
        
        // Show order history button for all users
        const viewOrderHistoryBtn = document.getElementById('viewOrderHistoryBtn');
        if (viewOrderHistoryBtn) {
            viewOrderHistoryBtn.style.display = 'inline-flex';
        }
        
        // Update cart badge
        this.cartManager.updateCartBadge();
    }
    
    setupCartUI() {
        // View cart button
        const viewCartBtn = document.getElementById('viewCartBtn');
        if (viewCartBtn) {
            viewCartBtn.addEventListener('click', () => {
                this.openCartModal();
            });
        }
        
        // Cart modal close
        const closeCartModal = document.getElementById('closeCartModal');
        if (closeCartModal) {
            closeCartModal.addEventListener('click', () => {
                this.closeCartModal();
            });
        }
        
        const cartModal = document.getElementById('cartModal');
        if (cartModal) {
            cartModal.addEventListener('click', (e) => {
                if (e.target === cartModal) {
                    this.closeCartModal();
                }
            });
        }
        
        // Checkout button
        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                this.openPaymentModal();
            });
        }
        
        // Payment modal
        const closePaymentModal = document.getElementById('closePaymentModal');
        const cancelPaymentBtn = document.getElementById('cancelPaymentBtn');
        const paymentModal = document.getElementById('paymentModal');
        const paymentForm = document.getElementById('paymentForm');
        
        if (closePaymentModal) {
            closePaymentModal.addEventListener('click', () => {
                this.closePaymentModal();
            });
        }
        
        if (cancelPaymentBtn) {
            cancelPaymentBtn.addEventListener('click', () => {
                this.closePaymentModal();
            });
        }
        
        if (paymentModal) {
            paymentModal.addEventListener('click', (e) => {
                if (e.target === paymentModal) {
                    this.closePaymentModal();
                }
            });
        }
        
        if (paymentForm) {
            paymentForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.processPayment();
            });
        }
        
        // Order history button
        const viewOrderHistoryBtn = document.getElementById('viewOrderHistoryBtn');
        if (viewOrderHistoryBtn) {
            viewOrderHistoryBtn.addEventListener('click', () => {
                this.openOrderHistory();
            });
        }
        
        // Order history modal close
        const closeOrderHistoryModal = document.getElementById('closeOrderHistoryModal');
        if (closeOrderHistoryModal) {
            closeOrderHistoryModal.addEventListener('click', () => {
                this.closeOrderHistory();
            });
        }
        
        const orderHistoryModal = document.getElementById('orderHistoryModal');
        if (orderHistoryModal) {
            orderHistoryModal.addEventListener('click', (e) => {
                if (e.target === orderHistoryModal) {
                    this.closeOrderHistory();
                }
            });
        }
    }
    
    openCartModal() {
        const cartModal = document.getElementById('cartModal');
        this.displayCart();
        cartModal.classList.add('active');
    }
    
    closeCartModal() {
        const cartModal = document.getElementById('cartModal');
        cartModal.classList.remove('active');
    }
    
    displayCart() {
        const cartContent = document.getElementById('cartContent');
        const cartTotal = document.getElementById('cartTotal');
        
        if (!cartContent) return;
        
        if (this.cartManager.cart.length === 0) {
            cartContent.innerHTML = `
                <div class="empty-cart">
                    <p>Your cart is empty!</p>
                    <button class="btn btn-primary" onclick="productManager.closeCartModal()">Continue Shopping</button>
                </div>
            `;
            if (cartTotal) cartTotal.textContent = '0.00';
            return;
        }
        
        cartContent.innerHTML = this.cartManager.cart.map(item => `
            <div class="cart-item">
                <img src="${item.image || 'https://via.placeholder.com/100x100?text=No+Image'}" 
                     alt="${item.name}" 
                     class="cart-item-image"
                     onerror="this.src='https://via.placeholder.com/100x100?text=No+Image'">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>${this.cartManager.formatPrice(item.price)} each</p>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="productManager.cartManager.updateQuantity(${item.id}, ${item.quantity - 1}); productManager.displayCart();">-</button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="quantity-btn" onclick="productManager.cartManager.updateQuantity(${item.id}, ${item.quantity + 1}); productManager.displayCart();">+</button>
                </div>
                <div class="cart-item-price">
                    <strong>${this.cartManager.formatPrice(item.price * item.quantity)}</strong>
                </div>
                <button class="btn btn-danger cart-remove-btn" onclick="productManager.cartManager.removeFromCart(${item.id}); productManager.displayCart();">Remove</button>
            </div>
        `).join('');
        
        if (cartTotal) {
            const total = this.cartManager.getCartTotal();
            cartTotal.textContent = total.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        }
    }
    
    openPaymentModal() {
        if (this.cartManager.cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        
        const paymentModal = document.getElementById('paymentModal');
        const paymentSummary = document.getElementById('paymentSummary');
        const paymentTotal = document.getElementById('paymentTotal');
        
        // Display order summary
        if (paymentSummary) {
            paymentSummary.innerHTML = this.cartManager.cart.map(item => `
                <div class="payment-item">
                    <span>${item.name} x ${item.quantity}</span>
                    <span>${this.cartManager.formatPrice(item.price * item.quantity)}</span>
                </div>
            `).join('');
        }
        
        if (paymentTotal) {
            const total = this.cartManager.getCartTotal();
            paymentTotal.textContent = total.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        }
        
        this.closeCartModal();
        paymentModal.classList.add('active');
    }
    
    closePaymentModal() {
        const paymentModal = document.getElementById('paymentModal');
        paymentModal.classList.remove('active');
        document.getElementById('paymentForm').reset();
    }
    
    processPayment() {
        const upiId = document.getElementById('upiId').value.trim();
        
        // Empty check
        if (!upiId) {
            alert('Please enter your UPI ID!');
            return;
        }
        
        // UPI format validation
        const upiPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+$/;
        if (!upiPattern.test(upiId)) {
            alert('Invalid UPI ID format! Please use format: username@paytm or username@ybl or username@phonepe');
            return;
        }
        
        // Process payment
        const total = this.cartManager.getCartTotal();
        const orderId = 'ORD' + Date.now();
        const currentUser = auth.getUser();
        
        // Create order object
        const order = {
            id: orderId,
            userId: currentUser.id,
            userName: currentUser.name,
            userEmail: currentUser.email,
            items: this.cartManager.cart.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                image: item.image
            })),
            total: total,
            upiId: upiId,
            date: new Date().toISOString(),
            status: 'Completed'
        };
        
        // Save order
        this.saveOrder(order);
        
        // Simulate payment processing
        alert(`Payment successful!\n\nOrder ID: ${orderId}\nUPI ID: ${upiId}\nAmount: ${this.cartManager.formatPrice(total)}\n\nThank you for your purchase!`);
        
        // Clear cart after successful payment
        this.cartManager.clearCart();
        this.cartManager.updateCartBadge();
        this.closePaymentModal();
        this.displayCart();
    }
    
    saveOrder(order) {
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));
    }
    
    getOrders() {
        return JSON.parse(localStorage.getItem('orders') || '[]');
    }
    
    getUserOrders(userId) {
        const orders = this.getOrders();
        return orders.filter(order => order.userId === userId);
    }
    
    getAllOrders() {
        return this.getOrders();
    }
    
    openOrderHistory() {
        const orderHistoryModal = document.getElementById('orderHistoryModal');
        this.displayOrderHistory();
        orderHistoryModal.classList.add('active');
    }
    
    closeOrderHistory() {
        const orderHistoryModal = document.getElementById('orderHistoryModal');
        orderHistoryModal.classList.remove('active');
    }
    
    displayOrderHistory() {
        const orderHistoryContent = document.getElementById('orderHistoryContent');
        if (!orderHistoryContent) return;
        
        let orders;
        if (auth.isAdmin()) {
            // Admin sees all orders with user names and product details
            orders = this.getAllOrders();
        } else {
            // User sees only their own orders
            const currentUser = auth.getUser();
            orders = this.getUserOrders(currentUser.id);
        }
        
        if (orders.length === 0) {
            orderHistoryContent.innerHTML = `
                <div class="empty-orders">
                    <p>No orders found!</p>
                </div>
            `;
            return;
        }
        
        // Sort orders by date (newest first)
        orders.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        orderHistoryContent.innerHTML = orders.map(order => {
            const orderDate = new Date(order.date).toLocaleString('en-IN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            
            const adminInfo = auth.isAdmin() ? `
                <p class="order-user">Customer: <strong>${order.userName}</strong> (${order.userEmail})</p>
            ` : '';
            
            return `
                <div class="order-card">
                    <div class="order-header">
                        <div class="order-info">
                            <h3>Order ID: ${order.id}</h3>
                            ${adminInfo}
                            <p class="order-date">Date: ${orderDate}</p>
                            <p class="order-status">Status: <span class="status-badge status-${order.status.toLowerCase()}">${order.status}</span></p>
                        </div>
                        <div class="order-total">
                            <strong>Total: ${this.cartManager.formatPrice(order.total)}</strong>
                        </div>
                    </div>
                    <div class="order-items">
                        <h4>Products:</h4>
                        <div class="order-items-list">
                            ${order.items.map(item => `
                                <div class="order-item">
                                    <img src="${item.image || 'https://via.placeholder.com/60x60?text=No+Image'}" 
                                         alt="${item.name}" 
                                         class="order-item-image"
                                         onerror="this.src='https://via.placeholder.com/60x60?text=No+Image'">
                                    <div class="order-item-details">
                                        <h5>${item.name}</h5>
                                        <p>Quantity: ${item.quantity} × ${this.cartManager.formatPrice(item.price)}</p>
                                    </div>
                                    <div class="order-item-total">
                                        ${this.cartManager.formatPrice(item.price * item.quantity)}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div class="order-footer">
                        <p class="order-payment">Payment: UPI (${order.upiId})</p>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    setupCategoryFilter() {
        const categoryFilter = document.getElementById('categoryFilter');
        if (!categoryFilter) return;
        
        const categories = [...new Set(this.products.map(p => p.category))];
        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            categoryFilter.appendChild(option);
        });
    }
    
    setupEventListeners() {
        // Add product button
        const addBtn = document.getElementById('addProductBtn');
        if (addBtn) {
            addBtn.addEventListener('click', () => {
                this.openModal();
            });
        }
        
        // Modal close
        const closeModal = document.getElementById('closeModal');
        const cancelBtn = document.getElementById('cancelBtn');
        const modal = document.getElementById('productModal');
        
        if (closeModal) {
            closeModal.addEventListener('click', () => {
                this.closeModal();
            });
        }
        
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                this.closeModal();
            });
        }
        
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal();
                }
            });
        }
        
        // Product form
        const productForm = document.getElementById('productForm');
        if (productForm) {
            productForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveProduct();
            });
        }
        
        // Search
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', () => {
                this.filterProducts();
            });
        }
        
        // Category filter
        const categoryFilter = document.getElementById('categoryFilter');
        if (categoryFilter) {
            categoryFilter.addEventListener('change', () => {
                this.filterProducts();
            });
        }
    }
    
    filterProducts() {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        const category = document.getElementById('categoryFilter').value;
        
        this.filteredProducts = this.products.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                                 product.description.toLowerCase().includes(searchTerm);
            const matchesCategory = !category || product.category === category;
            return matchesSearch && matchesCategory;
        });
        
        this.displayProducts();
    }
    
    displayProducts() {
        const grid = document.getElementById('productsGrid');
        const emptyState = document.getElementById('emptyState');
        
        if (!grid) return;
        
        if (this.filteredProducts.length === 0) {
            grid.style.display = 'none';
            if (emptyState) emptyState.style.display = 'block';
            return;
        }
        
        grid.style.display = 'grid';
        if (emptyState) emptyState.style.display = 'none';
        
        grid.innerHTML = this.filteredProducts.map(product => `
            <div class="product-card fade-in">
                <img src="${product.image || 'https://via.placeholder.com/400x200?text=No+Image'}" 
                     alt="${product.name}" 
                     class="product-image"
                     onerror="this.src='https://via.placeholder.com/400x200?text=No+Image'">
                <h3 class="product-name">${product.name}</h3>
                <span class="product-category">${product.category}</span>
                <p class="product-description">${product.description || 'No description available'}</p>
                <div class="product-footer">
                    <div>
                        <div class="product-price">${this.cartManager.formatPrice(product.price)}</div>
                        <div class="product-stock ${product.stock < 10 ? 'stock-low' : 'stock-ok'}">
                            Stock: ${product.stock}
                        </div>
                    </div>
                </div>
                ${auth.isAdmin() ? `
                    <div class="product-actions">
                        <button class="btn btn-secondary" onclick="productManager.editProduct(${product.id})">
                            Edit
                        </button>
                        <button class="btn btn-danger" onclick="productManager.deleteProduct(${product.id})">
                            Delete
                        </button>
                    </div>
                ` : `
                    <div class="product-actions">
                        <button class="btn btn-primary btn-block" onclick="productManager.cartManager.addToCart(productManager.products.find(p => p.id === ${product.id})); productManager.cartManager.updateCartBadge();">
                            Add to Cart
                        </button>
                    </div>
                `}
            </div>
        `).join('');
    }
    
    openModal(productId = null) {
        if (!auth.isAdmin()) {
            alert('Only admins can add/edit products!');
            return;
        }
        
        const modal = document.getElementById('productModal');
        const modalTitle = document.getElementById('modalTitle');
        const form = document.getElementById('productForm');
        
        if (productId) {
            const product = this.products.find(p => p.id === productId);
            if (product) {
                document.getElementById('productId').value = product.id;
                document.getElementById('productName').value = product.name;
                document.getElementById('productCategory').value = product.category;
                document.getElementById('productPrice').value = product.price;
                document.getElementById('productStock').value = product.stock;
                document.getElementById('productDescription').value = product.description || '';
                document.getElementById('productImage').value = product.image || '';
                modalTitle.textContent = 'Edit Product';
            }
        } else {
            form.reset();
            document.getElementById('productId').value = '';
            modalTitle.textContent = 'Add New Product';
        }
        
        modal.classList.add('active');
    }
    
    closeModal() {
        const modal = document.getElementById('productModal');
        modal.classList.remove('active');
        document.getElementById('productForm').reset();
    }
    
    saveProduct() {
        if (!auth.isAdmin()) {
            alert('Only admins can save products!');
            return;
        }
        
        const id = document.getElementById('productId').value;
        const name = document.getElementById('productName').value;
        const category = document.getElementById('productCategory').value;
        const price = parseFloat(document.getElementById('productPrice').value);
        const stock = parseInt(document.getElementById('productStock').value);
        const description = document.getElementById('productDescription').value;
        const image = document.getElementById('productImage').value;
        
        if (id) {
            // Update existing product
            const index = this.products.findIndex(p => p.id === parseInt(id));
            if (index !== -1) {
                this.products[index] = {
                    ...this.products[index],
                    name,
                    category,
                    price,
                    stock,
                    description,
                    image: image || this.products[index].image
                };
                alert('Product updated successfully!');
            }
        } else {
            // Create new product
            const newId = this.products.length > 0 ? Math.max(...this.products.map(p => p.id)) + 1 : 1;
            this.products.push({
                id: newId,
                name,
                category,
                price,
                stock,
                description,
                image: image || 'https://via.placeholder.com/400x200?text=No+Image'
            });
            alert('Product added successfully!');
        }
        
        this.saveProducts();
        this.filterProducts();
        this.setupCategoryFilter();
        this.closeModal();
    }
    
    editProduct(id) {
        if (!auth.isAdmin()) {
            alert('Only admins can edit products!');
            return;
        }
        this.openModal(id);
    }
    
    deleteProduct(id) {
        if (!auth.isAdmin()) {
            alert('Only admins can delete products!');
            return;
        }
        
        if (confirm('Are you sure you want to delete this product?')) {
            this.products = this.products.filter(p => p.id !== id);
            this.saveProducts();
            this.filterProducts();
            alert('Product deleted successfully!');
        }
    }
}

// Initialize Product Manager
let productManager;
if (document.getElementById('productsGrid')) {
    productManager = new ProductManager();
}

