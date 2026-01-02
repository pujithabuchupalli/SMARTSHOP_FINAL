// Data
const products = [
    {id:1,name:"Wireless Bluetooth Headphones",category:"electronics",price:79.99,originalPrice:99.99,rating:4.5,reviews:2847,badges:["sale","trending"],emoji:"🎧"},
    {id:2,name:"Smart Fitness Watch",category:"electronics",price:199.99,rating:4.3,reviews:1205,badges:["new"],emoji:"⌚"},
    {id:3,name:"MacBook Pro M3",category:"electronics",price:1999.99,rating:4.8,reviews:1234,badges:["trending"],emoji:"💻"},
    {id:4,name:"iPhone 15 Pro",category:"electronics",price:1199.99,rating:4.9,reviews:2341,badges:["new"],emoji:"📱"},
    {id:5,name:"Nike Air Max 270",category:"clothing",price:150.00,rating:4.5,reviews:567,badges:[],emoji:"👟"},
    {id:6,name:"Patagonia Winter Jacket",category:"clothing",price:299.99,originalPrice:349.99,rating:4.6,reviews:234,badges:["sale"],emoji:"🧥"},
    {id:7,name:"Smart Home Hub",category:"home",price:129.99,rating:4.4,reviews:445,badges:[],emoji:"🏠"},
    {id:8,name:"Yoga Mat Premium",category:"sports",price:79.99,rating:4.8,reviews:678,badges:["trending"],emoji:"🧘"},
    {id:9,name:"The Design of Everyday Things",category:"books",price:24.99,rating:4.7,reviews:891,badges:[],emoji:"📚"},
    {id:10,name:"KitchenAid Mixer",category:"home",price:379.99,rating:4.9,reviews:445,badges:["trending"],emoji:"🍰"}
];

const orders = [
    {id:"ORD-2024-001",items:["Wireless Bluetooth Headphones","Smart Fitness Watch"],total:279.98,status:"shipped",orderDate:"2024-01-15",estimatedDelivery:"2024-01-20",trackingNumber:"TRK123456789",timeline:[{status:"Order Placed",date:"2024-01-15",completed:true},{status:"Processing",date:"2024-01-16",completed:true},{status:"Shipped",date:"2024-01-17",completed:true},{status:"Out for Delivery",date:"2024-01-20",completed:false},{status:"Delivered",date:"",completed:false}]},
    {id:"ORD-2024-002",items:["MacBook Pro M3"],total:1999.99,status:"processing",orderDate:"2024-01-18",estimatedDelivery:"2024-01-25",trackingNumber:"TRK987654321",timeline:[{status:"Order Placed",date:"2024-01-18",completed:true},{status:"Processing",date:"2024-01-19",completed:true},{status:"Shipped",date:"",completed:false},{status:"Out for Delivery",date:"",completed:false},{status:"Delivered",date:"",completed:false}]}
];

const returns = [
    {id:"RET-2024-001",orderId:"ORD-2023-045",item:"Nike Air Max 270",reason:"Size too small",status:"approved",returnDate:"2024-01-10",refundAmount:150.00,timeline:[{status:"Return Requested",date:"2024-01-10",completed:true},{status:"Return Approved",date:"2024-01-11",completed:true},{status:"Item Shipped Back",date:"2024-01-12",completed:true},{status:"Item Received",date:"2024-01-15",completed:true},{status:"Refund Processed",date:"2024-01-16",completed:true}]}
];

const chatResponses = {
    "track":"I can help you track your orders! Let me show you your recent orders.",
    "order":"I can help you track your orders! Let me show you your recent orders.",
    "return":"I'll help you with returns. Let me show your return history.",
    "refund":"I'll help you with returns. Let me show your return history.",
    "cart":"Let me show you what's in your shopping cart.",
    "wishlist":"Here's your wishlist with all saved items.",
    "laptop":"I found great laptops! The MacBook Pro M3 is excellent for creative work. Would you like to see more?",
    "macbook":"The MacBook Pro M3 is our top laptop with amazing performance!",
    "computer":"We have excellent laptops and desktops. Let me show you electronics.",
    "headphones":"The Wireless Bluetooth Headphones are on sale at $79.99! Great sound quality with 4.5⭐ rating.",
    "headset":"The Wireless Bluetooth Headphones are on sale! Perfect for music and calls.",
    "phone":"The iPhone 15 Pro has an amazing camera system and is our newest model at $1199.99.",
    "iphone":"The iPhone 15 Pro is available! Latest model with pro camera features.",
    "watch":"The Smart Fitness Watch at $199.99 tracks your health and fitness perfectly!",
    "jacket":"The Patagonia Winter Jacket is on sale for $299.99! Perfect for cold weather.",
    "clothes":"Let me show you our clothing collection including jackets and shoes.",
    "shoe":"Nike Air Max 270 are available at $150! Comfortable and stylish.",
    "nike":"Nike Air Max 270 - great running shoes at $150!",
    "book":"The Design of Everyday Things is a great read at $24.99!",
    "home":"We have smart home hubs and kitchen appliances. Let me show you!",
    "kitchen":"The KitchenAid Mixer at $379.99 is perfect for baking!",
    "yoga":"Yoga Mat Premium at $79.99 - highly rated for comfort and durability!",
    "sport":"Let me show you our sports equipment including yoga mats and fitness gear.",
    "fitness":"The Smart Fitness Watch and Yoga Mat are great fitness products!",
    "cheap":"Let me show you our affordable options. The Design of Everyday Things book is just $24.99!",
    "expensive":"Our premium products include MacBook Pro M3 ($1999.99) and iPhone 15 Pro ($1199.99).",
    "sale":"We have great deals! Check out items with the SALE badge for discounts!",
    "discount":"Several items are on sale including headphones and jackets!",
    "help":"I can help you with: 🔍 Finding products, 🛒 Managing cart, ❤️ Wishlist, 📦 Order tracking, ↩️ Returns. What do you need?",
    "hi":"Hello! 👋 I'm your shopping assistant. Looking for something specific today?",
    "hello":"Hi there! 👋 How can I help you shop today?",
    "thanks":"You're welcome! 😊 Let me know if you need anything else!",
    "thank":"You're welcome! Happy to help! 😊",
    "default":"I'm here to help you shop! You can ask me about products (laptops, phones, clothes), check your cart, track orders, or manage returns. What are you looking for?"
};

// State
let wishlist = JSON.parse(localStorage.getItem('wishlist')||'[]');
let cart = JSON.parse(localStorage.getItem('cart')||'[]');
let currentFilter = 'all';
let cameraStream = null;

// Display Functions
function displayProducts(prods = products) {
    const filtered = currentFilter === 'all' ? prods : prods.filter(p => p.category === currentFilter);
    document.getElementById('productsGrid').innerHTML = filtered.map(p => `
        <div class="product-card">
            <div class="product-image">${p.emoji}
                <div class="product-badges">${p.badges.map(b => `<span class="badge ${b}">${b}</span>`).join('')}</div>
                <div class="product-actions">
                    <button class="action-btn ${wishlist.includes(p.id)?'active':''}" onclick="toggleWishlist(${p.id})">❤️</button>
                </div>
            </div>
            <div class="product-name">${p.name}</div>
            <div class="product-price">
                <span class="current-price">$${p.price}</span>
                ${p.originalPrice?`<span class="original-price">$${p.originalPrice}</span>`:''}
            </div>
            <div class="product-rating">
                <span class="rating-stars">⭐</span>${p.rating} (${p.reviews})
            </div>
            <button class="add-to-cart-btn" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
    `).join('');
}

function updateCounts() {
    document.getElementById('wishlistCount').textContent = wishlist.length;
    document.getElementById('cartCount').textContent = cart.length;
}

// Product Actions
function toggleWishlist(id) {
    const idx = wishlist.indexOf(id);
    idx > -1 ? wishlist.splice(idx, 1) : wishlist.push(id);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateCounts();
    displayProducts();
    showNotification(idx > -1 ? 'Removed from wishlist' : 'Added to wishlist');
}

function addToCart(id) {
    cart.push(id);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCounts();
    showNotification('Added to cart!');
}

function removeFromCart(id) {
    const idx = cart.indexOf(id);
    if (idx > -1) cart.splice(idx, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCounts();
    openModal('cartModal');
}

// Search
function searchProducts(query) {
    const results = products.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) || 
        p.category === query
    );
    displayProducts(results);
    document.getElementById('sectionTitle').textContent = results.length ? 'Search Results' : 'No results found';
    if(results.length) addChatMessage(`Found ${results.length} products!`, 'bot');
}

// Chat
function addChatMessage(msg, sender) {
    const div = document.createElement('div');
    div.className = `message ${sender}`;
    div.textContent = msg;
    const container = document.getElementById('chatMessages');
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

function handleChatMessage() {
    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if (!msg) return;
    
    addChatMessage(msg, 'user');
    input.value = '';
    
    setTimeout(() => {
        const lower = msg.toLowerCase();
        let response = chatResponses.default;
        let actionTaken = false;
        
        // Find best matching response
        for (const [key, val] of Object.entries(chatResponses)) {
            if (lower.includes(key)) {
                response = val;
                break;
            }
        }
        
        addChatMessage(response, 'bot');
        
        // Execute actions based on keywords
        if (lower.includes('track') || lower.includes('order status')) {
            showOrderTracking();
            actionTaken = true;
        } 
        else if (lower.includes('return') || lower.includes('refund')) {
            showReturnTracking();
            actionTaken = true;
        } 
        else if (lower.includes('cart')) {
            openModal('cartModal');
            actionTaken = true;
        } 
        else if (lower.includes('wishlist') || lower.includes('saved')) {
            openModal('wishlistModal');
            actionTaken = true;
        }
        
        // Search for products
        if (!actionTaken && (lower.includes('show') || lower.includes('find') || lower.includes('search'))) {
            let found = false;
            for (const p of products) {
                if (lower.includes(p.category)) {
                    searchProducts(p.category);
                    found = true;
                    break;
                } else if (lower.includes(p.name.toLowerCase().split(' ')[0])) {
                    searchProducts(p.name.split(' ')[0]);
                    found = true;
                    break;
                }
            }
            if (!found) {
                // Search by category keywords
                if (lower.includes('laptop') || lower.includes('computer') || lower.includes('phone') || 
                    lower.includes('watch') || lower.includes('headphone')) {
                    searchProducts('electronics');
                } else if (lower.includes('cloth') || lower.includes('jacket') || lower.includes('shoe')) {
                    searchProducts('clothing');
                } else if (lower.includes('home') || lower.includes('kitchen')) {
                    searchProducts('home');
                } else if (lower.includes('yoga') || lower.includes('fitness') || lower.includes('sport')) {
                    searchProducts('sports');
                } else if (lower.includes('book')) {
                    searchProducts('books');
                }
            }
        }
        // Auto-search when specific products mentioned
        else if (!actionTaken) {
            if (lower.includes('laptop') || lower.includes('macbook')) searchProducts('electronics');
            else if (lower.includes('phone') || lower.includes('iphone')) searchProducts('electronics');
            else if (lower.includes('headphone') || lower.includes('headset')) searchProducts('electronics');
            else if (lower.includes('watch')) searchProducts('electronics');
            else if (lower.includes('jacket') || lower.includes('cloth')) searchProducts('clothing');
            else if (lower.includes('shoe') || lower.includes('nike')) searchProducts('clothing');
            else if (lower.includes('yoga') || lower.includes('fitness')) searchProducts('sports');
            else if (lower.includes('book')) searchProducts('books');
            else if (lower.includes('kitchen') || lower.includes('home')) searchProducts('home');
        }
    }, 800);
}

function handleQuickAction(action) {
    addChatMessage(action, 'user');
    setTimeout(() => {
        const lower = action.toLowerCase();
        let response = chatResponses[lower.replace('show ', '').replace('view ', '')] || chatResponses.default;
        
        addChatMessage(response, 'bot');
        
        if (lower.includes('track') || lower.includes('order')) {
            showOrderTracking();
        } else if (lower.includes('return')) {
            showReturnTracking();
        } else if (lower.includes('cart')) {
            openModal('cartModal');
        } else if (lower.includes('wishlist')) {
            openModal('wishlistModal');
        }
    }, 800);
}

// Modals
function openModal(id) {
    if (id === 'wishlistModal') {
        const items = wishlist.map(wid => products.find(p => p.id === wid)).filter(Boolean);
        document.getElementById('wishlistContent').innerHTML = items.length ? items.map(p => `
            <div class="item-card">
                <div class="item-image">${p.emoji}</div>
                <div class="item-info">
                    <div class="item-name">${p.name}</div>
                    <div class="item-price">$${p.price}</div>
                </div>
                <button class="item-btn" onclick="addToCart(${p.id});openModal('wishlistModal')">Add to Cart</button>
                <button class="item-btn remove" onclick="toggleWishlist(${p.id});openModal('wishlistModal')">Remove</button>
            </div>
        `).join('') : '<div class="empty-state"><p>Your wishlist is empty</p></div>';
    } else if (id === 'cartModal') {
        const items = cart.map(cid => products.find(p => p.id === cid)).filter(Boolean);
        const total = items.reduce((sum, p) => sum + p.price, 0);
        document.getElementById('cartContent').innerHTML = items.length ? items.map(p => `
            <div class="item-card">
                <div class="item-image">${p.emoji}</div>
                <div class="item-info">
                    <div class="item-name">${p.name}</div>
                    <div class="item-price">$${p.price}</div>
                </div>
                <button class="item-btn remove" onclick="removeFromCart(${p.id})">Remove</button>
            </div>
        `).join('') : '<div class="empty-state"><p>Your cart is empty</p></div>';
        document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
        
        // Update checkout button
        const checkoutBtn = document.querySelector('.checkout-btn');
        if (items.length > 0) {
            checkoutBtn.onclick = () => openPayment(total);
            checkoutBtn.disabled = false;
        } else {
            checkoutBtn.onclick = null;
            checkoutBtn.disabled = true;
        }
    }
    document.getElementById(id).style.display = 'flex';
}

function closeModal(id) {
    document.getElementById(id).style.display = 'none';
}

// Order & Return Tracking
function showOrderTracking() {
    document.getElementById('orderTrackingContent').innerHTML = orders.map(o => `
        <div class="tracking-item">
            <div class="tracking-header">
                <div class="order-id">${o.id}</div>
                <div class="order-status status-${o.status}">${o.status.toUpperCase()}</div>
            </div>
            <div class="order-details">
                <p><b>Items:</b> ${o.items.join(', ')}</p>
                <p><b>Total:</b> $${o.total}</p>
                <p><b>Order Date:</b> ${o.orderDate}</p>
                <p><b>Est. Delivery:</b> ${o.estimatedDelivery}</p>
            </div>
            <div class="tracking-timeline">
                ${o.timeline.map(t => `
                    <div class="timeline-item">
                        <div class="timeline-dot ${t.completed?'completed':''}"></div>
                        <div><b>${t.status}</b>${t.date?` - ${t.date}`:''}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
    openModal('orderTrackingModal');
}

function showReturnTracking() {
    document.getElementById('returnTrackingContent').innerHTML = returns.map(r => `
        <div class="tracking-item">
            <div class="tracking-header">
                <div class="order-id">${r.id}</div>
                <div class="order-status status-${r.status}">${r.status.toUpperCase()}</div>
            </div>
            <div class="order-details">
                <p><b>Original Order:</b> ${r.orderId}</p>
                <p><b>Item:</b> ${r.item}</p>
                <p><b>Reason:</b> ${r.reason}</p>
                <p><b>Refund:</b> $${r.refundAmount}</p>
            </div>
            <div class="tracking-timeline">
                ${r.timeline.map(t => `
                    <div class="timeline-item">
                        <div class="timeline-dot ${t.completed?'completed':''}"></div>
                        <div><b>${t.status}</b>${t.date?` - ${t.date}`:''}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
    openModal('returnTrackingModal');
}

// Visual Search
function closeVisualSearch() {
    document.getElementById('visualSearchModal').style.display = 'none';
    if (cameraStream) {
        cameraStream.getTracks().forEach(t => t.stop());
        cameraStream = null;
        document.getElementById('cameraVideo').style.display = 'none';
        document.getElementById('startCameraBtn').style.display = 'inline-block';
        document.getElementById('captureBtn').style.display = 'none';
    }
}

async function startCamera() {
    try {
        cameraStream = await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});
        const video = document.getElementById('cameraVideo');
        video.srcObject = cameraStream;
        video.style.display = 'block';
        document.getElementById('startCameraBtn').style.display = 'none';
        document.getElementById('captureBtn').style.display = 'inline-block';
        document.getElementById('capturedImage').style.display = 'none';
    } catch (e) {
        showNotification('Camera access denied');
    }
}

function capturePhoto() {
    const canvas = document.getElementById('cameraCanvas');
    const video = document.getElementById('cameraVideo');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    
    canvas.toBlob(blob => {
        const img = document.getElementById('capturedImage');
        img.src = URL.createObjectURL(blob);
        img.style.display = 'block';
        video.style.display = 'none';
        analyzeImage();
    });
    
    if (cameraStream) {
        cameraStream.getTracks().forEach(t => t.stop());
        cameraStream = null;
    }
}

function analyzeImage() {
    addChatMessage('🔍 Analyzing image...', 'bot');
    showNotification('Analyzing image...');
    
    setTimeout(() => {
        displayProducts(products.slice(0, 3));
        document.getElementById('sectionTitle').textContent = 'Visual Search Results';
        addChatMessage('✨ Found matching products!', 'bot');
        closeVisualSearch();
    }, 2000);
}

// Notifications
function showNotification(msg) {
    const notif = document.createElement('div');
    notif.className = 'notification';
    notif.textContent = msg;
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 3000);
}

// Payment Functions
let selectedPaymentMethod = null;

function openPayment(total) {
    const items = cart.map(cid => products.find(p => p.id === cid)).filter(Boolean);
    const shipping = 5;
    const tax = (total + shipping) * 0.1;
    const finalTotal = total + shipping + tax;
    
    // Display order items
    document.getElementById('orderItems').innerHTML = items.map(p => 
        `<div class="order-item"><span>${p.name}</span><span>$${p.price}</span></div>`
    ).join('');
    
    document.getElementById('paySubtotal').textContent = `$${total.toFixed(2)}`;
    document.getElementById('payTax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('payTotal').textContent = `$${finalTotal.toFixed(2)}`;
    
    selectedPaymentMethod = null;
    document.getElementById('paymentDetails').innerHTML = '';
    
    closeModal('cartModal');
    openModal('paymentModal');
}

function selectPayment(method) {
    selectedPaymentMethod = method;
    document.querySelectorAll('.payment-option').forEach(opt => opt.style.borderColor = '#e0e7ff');
    document.querySelector(`#${method}`).parentElement.style.borderColor = '#667eea';
    document.getElementById(method).checked = true;
    
    const detailsDiv = document.getElementById('paymentDetails');
    
    if (method === 'card') {
        detailsDiv.innerHTML = `
            <div class="card-form">
                <input type="text" id="cardNumber" placeholder="Card Number" maxlength="16" pattern="\\d{16}">
                <div class="card-row">
                    <input type="text" id="expiry" placeholder="MM/YY" maxlength="5">
                    <input type="text" id="cvv" placeholder="CVV" maxlength="3">
                </div>
                <input type="text" id="cardName" placeholder="Cardholder Name">
            </div>
        `;
    } else if (method === 'upi') {
        detailsDiv.innerHTML = `
            <div class="upi-form">
                <input type="text" id="upiId" placeholder="Enter UPI ID (e.g., yourname@upi)">
            </div>
        `;
    } else {
        detailsDiv.innerHTML = '';
    }
}

function placeOrder() {
    // Validate address
    const name = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value.trim();
    const pincode = document.getElementById('pincode').value.trim();
    
    if (!name || !phone || !address || !city || !pincode) {
        showNotification('Please fill in all delivery details');
        return;
    }
    
    if (!selectedPaymentMethod) {
        showNotification('Please select a payment method');
        return;
    }
    
    // Validate payment details
    if (selectedPaymentMethod === 'card') {
        const cardNumber = document.getElementById('cardNumber').value.trim();
        const expiry = document.getElementById('expiry').value.trim();
        const cvv = document.getElementById('cvv').value.trim();
        const cardName = document.getElementById('cardName').value.trim();
        
        if (!cardNumber || !expiry || !cvv || !cardName) {
            showNotification('Please fill in all card details');
            return;
        }
    } else if (selectedPaymentMethod === 'upi') {
        const upiId = document.getElementById('upiId').value.trim();
        if (!upiId) {
            showNotification('Please enter UPI ID');
            return;
        }
    }
    
    // Process order
    const orderId = 'ORD-2024-' + Math.floor(Math.random() * 10000);
    const paymentBody = document.getElementById('paymentBody');
    
    paymentBody.innerHTML = `
        <div class="success-message">
            <h3>✅ Order Placed Successfully!</h3>
            <p>Thank you for your order!</p>
            <p class="order-id">Order ID: ${orderId}</p>
            <p>Delivery Address: ${address}, ${city} - ${pincode}</p>
            <p>Payment Method: ${selectedPaymentMethod.toUpperCase()}</p>
            <p style="margin-top:20px">Expected delivery in 3-5 business days</p>
            <button class="checkout-btn" onclick="finishOrder()">Continue Shopping</button>
        </div>
    `;
    
    showNotification('Order placed successfully!');
}

function finishOrder() {
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCounts();
    closeModal('paymentModal');
    addChatMessage('🎉 Your order has been placed! You can track it from the "Track Order" button.', 'bot');
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');
    
    if (chatInput) {
        chatInput.addEventListener('keypress', e => e.key === 'Enter' && handleChatMessage());
    }
    if (sendBtn) {
        sendBtn.addEventListener('click', handleChatMessage);
    }
    
    document.getElementById('searchBtn').onclick = () => searchProducts(document.getElementById('searchInput').value);
    document.getElementById('searchInput').onkeypress = e => e.key === 'Enter' && searchProducts(e.target.value);

    document.getElementById('voiceBtn').onclick = () => {
        if ('webkitSpeechRecognition' in window) {
            const recognition = new webkitSpeechRecognition();
            recognition.onstart = () => document.getElementById('voiceBtn').classList.add('listening');
            recognition.onresult = e => {
                const transcript = e.results[0][0].transcript;
                document.getElementById('searchInput').value = transcript;
                searchProducts(transcript);
                addChatMessage(`You said: "${transcript}"`, 'user');
            };
            recognition.onend = () => document.getElementById('voiceBtn').classList.remove('listening');
            recognition.start();
        } else {
            showNotification('Voice search not supported in this browser');
        }
    };

    document.getElementById('cameraBtn').onclick = () => document.getElementById('visualSearchModal').style.display = 'flex';
    document.getElementById('wishlistBtn').onclick = () => openModal('wishlistModal');
    document.getElementById('cartBtn').onclick = () => openModal('cartModal');

    document.getElementById('imageUpload').onchange = e => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = ev => {
                const img = document.getElementById('capturedImage');
                img.src = ev.target.result;
                img.style.display = 'block';
                document.getElementById('cameraVideo').style.display = 'none';
                analyzeImage();
            };
            reader.readAsDataURL(file);
        }
    };

    document.querySelectorAll('.filter-tag').forEach(tag => {
        tag.onclick = () => {
            document.querySelectorAll('.filter-tag').forEach(t => t.classList.remove('active'));
            tag.classList.add('active');
            currentFilter = tag.dataset.filter;
            displayProducts();
        };
    });

    document.querySelectorAll('.modal').forEach(m => {
        m.onclick = e => e.target === m && closeModal(m.id);
    });

    // Initialize
    displayProducts();
    updateCounts();
    setTimeout(() => addChatMessage('💡 Try voice search 🎤 or visual search 📷!', 'bot'), 3000);
});