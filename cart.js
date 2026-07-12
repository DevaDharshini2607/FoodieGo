// Dynamic Menu Categories Data
const menuCategories = {
    'non-veg': {
        title: 'Non-Vegetarian Starters',
        items: [
            { id: 1, name: 'Ginger Fried Chicken', price: 280, desc: 'Crispy fried chicken bites tossed with fresh ginger, peppers, and garlic glaze.', img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=400&q=80' },
            { id: 2, name: 'Spicy Chicken Lollipop', price: 295, desc: 'Wings prepared lollipop-style, marinated in classic local spices and deep-fried.', img: 'https://iheartumami.com/wp-content/uploads/2023/04/chicken-lollipop-recipe.jpg' },
            { id: 3, name: 'Malai Chicken Tikka', price: 310, desc: 'Creamy boneless chicken kebabs marinated in cashew cream, yogurt, and cardamom.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqAE4KOUMO__A_zOXIPo1oUH6RWqWPdOP6sIBrT7giAlIHCZtHftBGutg&s=10' },
            { id: 4, name: 'Crispy Fish Fingers', price: 330, desc: 'Golden crumbed fish fillets served with homemade lemon-dill tartar dipping sauce.', img: 'https://grandbaby-cakes.com/wp-content/uploads/2017/03/baked-fish-sticks-16.jpg' },
            { id: 21, name: 'Mutton Seekh Kebab', price: 395, desc: 'Minced spiced lamb skewers flavored with fresh herbs and cooked in clay oven.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm4m8-JqCWWuo7dyoTk2UWL-ZToww5mvmBKSQ1o5w6GwK-BA_ea2kmEv06&s=10' }
        ]
    },
    'veg': {
        title: 'Vegetarian Starters',
        items: [
            { id: 5, name: 'Crispy Vegetable Rolls', price: 160, desc: 'Golden crust rolls stuffed with dry-sauteed cabbage, carrots, and sweet bell peppers.', img: 'https://images.unsplash.com/photo-1645348464531-b08e288b84e9?auto=format&fit=crop&w=400&q=80' },
            { id: 6, name: 'Malai Paneer Tikka', price: 240, desc: 'Chunks of cottage cheese coated in premium cashew paste and grilled in clay tandoor.', img: 'https://images.unsplash.com/photo-1680359870402-5cc2954e50c6?auto=format&fit=crop&w=400&q=80' },
            { id: 7, name: 'Schezwan Crispy Corn', price: 185, desc: 'Crunchy sweet-corn kernels tossed in zesty homemade Schezwan spice mix.', img: 'https://images.unsplash.com/photo-1708782344330-44ca4786d1e5?auto=format&fit=crop&w=400&q=80' },
            { id: 22, name: 'Potato Lollypop', price: 195, desc: 'Crispy, golden-fried potato balls skewered on toothpicks, seasoned with spices and served with a tangy dip.', img: 'https://images.unsplash.com/photo-1722670640597-4271fc32af61?auto=format&fit=crop&w=400&q=80' },
            { id: 23, name: 'Tandoori Mushroom Tikka', price: 220, desc: 'Plump button mushrooms marinated in spiced yogurt and grilled to smoky perfection.', img: 'https://images.unsplash.com/photo-1666001120694-3ebe8fd207be?auto=format&fit=crop&w=400&q=80' }
        ]
    },
    'soups': {
        title: 'Warm Soups',
        items: [
            { id: 8, name: 'Hot and Sour Veg Broth', price: 135, desc: 'Tangy, spicy clear soup simmered with fine chopped Chinese vegetables and vinegars.', img: 'https://images.unsplash.com/photo-1665594051407-7385d281ad76?auto=format&fit=crop&w=400&q=80' },
            { id: 9, name: 'Golden Sweet Corn Soup', price: 125, desc: 'Mild, sweet corn cream soup with crushed corn bites, peas, and fresh cilantro flakes.', img: 'https://images.unsplash.com/photo-1662469863610-0cf8b6e68159?auto=format&fit=crop&w=400&q=80' },
            { id: 24, name: 'Mushroom Cream Soup', price: 145, desc: 'Smooth, velvety cream of forest mushrooms flavored with fresh thyme and garlic butter.', img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80' },
            { id: 25, name: 'Spicy Manchow Soup', price: 140, desc: 'Spicy dark vegetable broth served filled with scallions and topped with crunchy fried noodles.', img: 'https://images.unsplash.com/photo-1569562211093-4ed0d0758f12?auto=format&fit=crop&w=400&q=80' }
        ]
    },
    'seafood': {
        title: 'Fish & Grilled Seafood',
        items: [
            { id: 10, name: 'Grilled Salmon Glaze', price: 390, desc: 'Pan-seared garlic salmon fillet with grilled asparagus and lime-parsley dressing.', img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=400&q=80' },
            { id: 11, name: 'Golden Prawn Tempura', price: 360, desc: 'Crispy batter-fried prawns served with dynamic sweet chili sauce and wasabi mayo.', img: 'https://images.unsplash.com/photo-1736381734216-74bc8644d3ef?auto=format&fit=crop&w=400&q=80' },
            { id: 26, name: 'Cajun Garlic Butter Shrimp', price: 375, desc: 'Jumbo shrimp sauteed in rich Cajun butter, chopped parsley, and white wine glaze.', img: 'https://images.unsplash.com/photo-1625943553852-781c6dd46faa?auto=format&fit=crop&w=400&q=80' },
            { id: 27, name: 'Chilli Garlic Calamari', price: 395, desc: 'Wok-tossed baby squid sections with bell peppers, green onions, and chili garlic glaze.', img: 'https://images.unsplash.com/photo-1579723669117-62211a4ed0c7?auto=format&fit=crop&w=400&q=80' }
        ]
    },
    'main-course': {
        title: 'Main Course Specialties',
        items: [
            { id: 12, name: 'Hyderabadi Chicken Biryani', price: 320, desc: 'Basmati rice cooked in slow dum steam with marinated chicken, saffron and mint.', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80' },
            { id: 13, name: 'Royal Paneer Butter Masala', price: 260, desc: 'Soft cottage cheese cubes in rich, sweet tomato butter gravy. Serves 2.', img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80' },
            { id: 14, name: 'Butter Chicken Specialties', price: 320, desc: 'Boneless tandoori chicken cooked in creamy tomato gravy with butter and fenugreek leaves.', img: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=400&q=80' },
            { id: 28, name: 'Dal Makhani Comfort', price: 210, desc: 'Slow-cooked black lentils simmered overnight with organic butter, cream, and mild spices.', img: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=400&q=80' },
            { id: 29, name: 'Butter Garlic Naan Basket', price: 80, desc: 'Fresh leavened clay-oven flatbreads brushed with minced garlic and melted butter. Cont. 3 pieces.', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80' }
        ]
    },
    'noodles': {
        title: 'Wok Noodles',
        items: [
            { id: 15, name: 'Mushroom Hakka Noodles', price: 190, desc: 'Stir-fried noodles loaded with wild mushrooms, baby onion stalks, and light sesame oil.', img: 'https://images.unsplash.com/photo-1692815153957-fefd061f078d?auto=format&fit=crop&w=400&q=80' },
            { id: 16, name: 'Schezwan Egg Noodles', price: 210, desc: 'Scrambled farm-fresh eggs tossed in high flame with noodles and hot Schezwan paste.', img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80' },
            { id: 30, name: 'Spicy Bangkok Pad Thai', price: 240, desc: 'Flat rice noodles with bean sprouts, peanuts, tofu, and customized sweet tamarind dressing.', img: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=400&q=80' },
            { id: 31, name: 'Singapore Rice Vermicelli', price: 230, desc: 'Thin rice vermicelli flavored with curry powder, sliced cabbage, and green peppers.', img: 'https://images.unsplash.com/photo-1637759079728-3f900db7a782?auto=format&fit=crop&w=400&q=80' }
        ]
    },
    'salads': {
        title: 'Fresh & Green Salads',
        items: [
            { id: 17, name: 'Organic Garden Salad', price: 150, desc: 'Gluten-free mix of sliced avocados, crispy cucumbers, iceberg lettuce and lemon oil.', img: 'https://images.unsplash.com/photo-1556386470-bcdc6a5e9b9e?auto=format&fit=crop&w=400&q=80' },
            { id: 18, name: 'Greek Feta Salad', price: 175, desc: 'Black olives, sliced bell peppers, fresh cucumbers, and cottage cheese feta crumbles.', img: 'https://images.unsplash.com/photo-1670237735381-ac5c7fa72c51?auto=format&fit=crop&w=400&q=80' },
            { id: 32, name: 'Sleek Avocado Caesar', price: 195, desc: 'Chilled romaine leaves, butter-toasted croutons, fresh avocado slices and Caesar dressing.', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80' },
            { id: 33, name: 'Quinoa & Pomegranate Green', price: 210, desc: 'Superfood mix of organic white quinoa, baby spinach, mint, and fresh pomegranate seeds.', img: 'https://images.unsplash.com/photo-1510629954389-c1e0da47d414?auto=format&fit=crop&w=400&q=80' }
        ]
    },
    'desserts': {
        title: 'Sweet Desserts',
        items: [
            { id: 19, name: 'Caramel Bourbon Cake', price: 195, desc: 'Decadent chocolate sponge layered with rich bourbon caramel cream and butterscotch pieces.', img: 'https://images.unsplash.com/photo-1611497406092-4bc22c54b322?auto=format&fit=crop&w=400&q=80' },
            { id: 20, name: 'Red Velvet Frost Cupcake', price: 95, desc: 'Fluffy sponge cake base topped with vanilla-cheese cloud frosting.', img: 'https://images.unsplash.com/photo-1610851467358-e2a4a5804335?auto=format&fit=crop&w=400&q=80' },
            { id: 34, name: 'Molten Chocolate Lava Cake', price: 190, desc: 'Warm chocolate cake with a rich liquid fudge center, served with vanilla bean ice cream.', img: 'https://images.unsplash.com/photo-1617305855058-336d24456869?auto=format&fit=crop&w=400&q=80' },
            { id: 35, name: 'Gourmet Mango Panna Cotta', price: 160, desc: 'Creamy Italian pudding dessert topped with fresh sweet mango puree glaze.', img: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=400&q=80' }
        ]
    }
};

// Global Shopping Cart State and Login Variables
let cart = [];
let activeDiscount = { code: "", type: "", value: 0, minCart: 0, maxLimit: Infinity, desc: "" };
let generatedOTP = null;
let loginSuccessCallback = null;

// Initialize page events
window.addEventListener('DOMContentLoaded', () => {
    // Parse cart
    const savedCart = localStorage.getItem('foodigoCart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
            updateCartUI();
        } catch (e) {
            console.error("Failed to parse cart localstorage", e);
        }
    }

    // Check if user is logged in
    const user = localStorage.getItem('currentUser');
    if (!user) {
        // Show login modal but allow skipping
        setTimeout(() => {
            showLoginModal(true);
        }, 800); // Small delay for nice visual page load feel
    } else {
        updateNavbarLoggedInUser();
    }
});

// Show login modal with options
function showLoginModal(allowSkip = true, callback = null) {
    loginSuccessCallback = callback;

    // Reset forms and validation alerts
    const loginForm = document.getElementById('authLoginForm');
    const signupForm = document.getElementById('authSignupForm');
    if (loginForm) loginForm.reset();
    if (signupForm) signupForm.reset();

    const alertDiv = document.getElementById('loginAlert');
    if (alertDiv) alertDiv.classList.add('d-none');
    const successDiv = document.getElementById('loginSuccessAlert');
    if (successDiv) successDiv.classList.add('d-none');

    // Default view: Login
    toggleLoginView('login');

    const closeBtn = document.getElementById('loginModalCloseBtn');
    const skipContainer = document.getElementById('skipLoginContainer');

    if (allowSkip) {
        if (closeBtn) closeBtn.style.setProperty('display', 'block', 'important');
        if (skipContainer) skipContainer.style.display = 'block';

        document.getElementById('loginModalLabel').innerHTML = '<i class="fas fa-user-circle mr-2 text-warning"></i>Welcome to FoodieGo';
    } else {
        if (closeBtn) closeBtn.style.setProperty('display', 'none', 'important');
        if (skipContainer) skipContainer.style.display = 'none';

        document.getElementById('loginModalLabel').innerHTML = '<i class="fas fa-lock mr-2 text-warning"></i>Login Required';
    }

    $('#loginModal').modal('show');
}

// Skip Login
function skipLogin() {
    $('#loginModal').modal('hide');
    loginSuccessCallback = null;
}

// Toggle between Login & Sign Up tabs
function toggleLoginView(view) {
    const loginForm = document.getElementById('authLoginForm');
    const signupForm = document.getElementById('authSignupForm');
    const tabLogin = document.getElementById('tab-login');
    const tabSignup = document.getElementById('tab-signup');

    // Clear alerts
    const alertDiv = document.getElementById('loginAlert');
    if (alertDiv) alertDiv.classList.add('d-none');
    const successDiv = document.getElementById('loginSuccessAlert');
    if (successDiv) successDiv.classList.add('d-none');

    if (view === 'login') {
        if (loginForm) loginForm.style.display = 'block';
        if (signupForm) signupForm.style.display = 'none';
        if (tabLogin) tabLogin.classList.add('active');
        if (tabSignup) tabSignup.classList.remove('active');
    } else {
        if (loginForm) loginForm.style.display = 'none';
        if (signupForm) signupForm.style.display = 'block';
        if (tabLogin) tabLogin.classList.remove('active');
        if (tabSignup) tabSignup.classList.add('active');
    }
}

// Handle User Signup
function handleSignupSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('signupName').value.trim();
    const username = document.getElementById('signupUsername').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;

    const alertDiv = document.getElementById('loginAlert');
    const successDiv = document.getElementById('loginSuccessAlert');

    if (alertDiv) alertDiv.classList.add('d-none');
    if (successDiv) successDiv.classList.add('d-none');

    // Validate passwords match
    if (password !== confirmPassword) {
        if (alertDiv) {
            alertDiv.textContent = "Passwords do not match!";
            alertDiv.classList.remove('d-none');
        }
        return;
    }

    // Retrieve users list database from LocalStorage
    let db = [];
    const savedDb = localStorage.getItem('users_database');
    if (savedDb) {
        try {
            db = JSON.parse(savedDb);
        } catch (e) {
            db = [];
        }
    }

    // Check if user already exists
    const exists = db.some(u => u.username.toLowerCase() === username.toLowerCase());
    if (exists) {
        if (alertDiv) {
            alertDiv.textContent = "Username is already registered! Please log in.";
            alertDiv.classList.remove('d-none');
        }
        return;
    }

    // Save new user in local database
    db.push({ name, username, password, address: "" });
    localStorage.setItem('users_database', JSON.stringify(db));

    // Show success and switch to login tab
    if (successDiv) {
        successDiv.textContent = "Signup successful! Enter password to log in.";
        successDiv.classList.remove('d-none');
    }

    document.getElementById('authSignupForm').reset();
    toggleLoginView('login');
    document.getElementById('loginUsername').value = username;
}

// Handle User Login
function handleLoginSubmit(event) {
    event.preventDefault();
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;

    const alertDiv = document.getElementById('loginAlert');
    const successDiv = document.getElementById('loginSuccessAlert');

    if (alertDiv) alertDiv.classList.add('d-none');
    if (successDiv) successDiv.classList.add('d-none');

    // Retrieve users list index
    let db = [];
    const savedDb = localStorage.getItem('users_database');
    if (savedDb) {
        try {
            db = JSON.parse(savedDb);
        } catch (e) {
            db = [];
        }
    }

    // Authenticate credentials against database records
    const matchedUser = db.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password === password);
    if (matchedUser) {
        // Save current session
        const currentUser = { name: matchedUser.name, contact: matchedUser.username };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));

        updateNavbarLoggedInUser();

        if (successDiv) {
            successDiv.textContent = `Welcome back, ${matchedUser.name}! Logging you in...`;
            successDiv.classList.remove('d-none');
        }

        setTimeout(() => {
            $('#loginModal').modal('hide');
            // Execute checkout callback if set
            if (loginSuccessCallback) {
                const callback = loginSuccessCallback;
                loginSuccessCallback = null;
                callback();
            }
        }, 800);
    } else {
        if (alertDiv) {
            alertDiv.textContent = "Invalid username or password!";
            alertDiv.classList.remove('d-none');
        }
    }
}

// Update navbar username / profile status
function updateNavbarLoggedInUser() {
    const userJson = localStorage.getItem('currentUser');
    const container = document.getElementById('navUserStatus');
    if (!container) return;

    if (userJson) {
        const user = JSON.parse(userJson);
        const firstName = user.name.split(' ')[0];

        container.innerHTML = `
            <div class="user-badge cursor-pointer" onclick="openProfileModal()" title="View Profile" style="cursor: pointer;">
                <i class="fas fa-user-circle mr-1"></i> Hi, ${firstName}
            </div>
        `;
    } else {
        container.innerHTML = `
            <button class="btn btn-warning btn-sm font-weight-bold text-white rounded-pill px-3" onclick="showLoginModal(true)">
                <i class="fas fa-sign-in-alt mr-1"></i>Login
            </button>
        `;
    }
}

// Log out user session
function handleLogout() {
    localStorage.removeItem('currentUser');
    updateNavbarLoggedInUser();

    // Reset checkout form fields
    const checkoutName = document.getElementById('checkoutName');
    const checkoutPhone = document.getElementById('checkoutPhone');
    const checkoutAddress = document.getElementById('checkoutAddress');
    if (checkoutName) checkoutName.value = "";
    if (checkoutPhone) checkoutPhone.value = "";
    if (checkoutAddress) checkoutAddress.value = "";
}

// Open profile information modal
function openProfileModal() {
    const userJson = localStorage.getItem('currentUser');
    if (!userJson) return;

    const user = JSON.parse(userJson);

    // Find matched record in local users database
    let db = [];
    const savedDb = localStorage.getItem('users_database');
    let userAddress = "";

    if (savedDb) {
        try {
            db = JSON.parse(savedDb);
            const fullRecord = db.find(u => u.username.toLowerCase() === user.contact.toLowerCase());
            if (fullRecord) {
                userAddress = fullRecord.address || "";
            }
        } catch (e) {
            console.error("Error reading users database", e);
        }
    }

    // Prefill modal placeholders
    document.getElementById('profileDisplayName').textContent = user.name;
    document.getElementById('profileDisplayUsername').textContent = user.contact;
    document.getElementById('profileInputName').value = user.name;
    document.getElementById('profileInputUsername').value = user.contact;
    document.getElementById('profileInputAddress').value = userAddress;

    // Reset alert status
    const alertDiv = document.getElementById('profileAlert');
    if (alertDiv) alertDiv.classList.add('d-none');

    $('#profileModal').modal('show');
}

// Save detailed profile edits
function saveProfileDetails(event) {
    event.preventDefault();

    const newName = document.getElementById('profileInputName').value.trim();
    const username = document.getElementById('profileInputUsername').value.trim();
    const newAddress = document.getElementById('profileInputAddress').value.trim();

    // Fetch users database
    let db = [];
    const savedDb = localStorage.getItem('users_database');
    if (savedDb) {
        try {
            db = JSON.parse(savedDb);
        } catch (e) {
            db = [];
        }
    }

    // Find and update matched user
    const matchedIndex = db.findIndex(u => u.username.toLowerCase() === username.toLowerCase());
    if (matchedIndex !== -1) {
        db[matchedIndex].name = newName;
        db[matchedIndex].address = newAddress;
        localStorage.setItem('users_database', JSON.stringify(db));
    }

    // Update active user session
    const updatedUserObj = { name: newName, contact: username };
    localStorage.setItem('currentUser', JSON.stringify(updatedUserObj));

    // Update visual layouts
    updateNavbarLoggedInUser();
    document.getElementById('profileDisplayName').textContent = newName;

    // Pre-fill checkout if form is currently open
    const checkoutName = document.getElementById('checkoutName');
    const checkoutAddress = document.getElementById('checkoutAddress');
    if (checkoutName) checkoutName.value = newName;
    if (checkoutAddress) checkoutAddress.value = newAddress;

    const alertDiv = document.getElementById('profileAlert');
    if (alertDiv) {
        alertDiv.textContent = "Profile updated successfully!";
        alertDiv.classList.remove('d-none');
    }

    setTimeout(() => {
        $('#profileModal').modal('hide');
    }, 800);
}

// Handle Profile Logout trigger
function handleProfileLogout() {
    $('#profileModal').modal('hide');
    // Allow animation to complete before clearing session
    setTimeout(() => {
        handleLogout();
    }, 200);
}

// Category Modal Loader
function openCategoryModal(categoryKey) {
    const category = menuCategories[categoryKey];
    if (!category) return;

    document.getElementById('categoryMenuModalLabel').textContent = category.title;
    const container = document.getElementById('categoryItemsContainer');
    if (container) {
        container.innerHTML = "";
        category.items.forEach(item => {
            const col = document.createElement('div');
            col.className = 'col-12 col-md-6 mb-3';
            col.innerHTML = `
                <div class="menu-detail-card h-100 p-2 shadow-sm d-flex flex-column justify-content-between">
                    <div>
                        <img src="${item.img}" class="rounded w-100 mb-2" style="height: 140px; object-fit: cover;" alt="${item.name}">
                        <div class="px-2">
                            <h6 class="menu-detail-item-title mb-1">${item.name}</h6>
                            <p class="menu-detail-item-desc mb-2 small text-muted">${item.desc}</p>
                        </div>
                    </div>
                    <div class="d-flex justify-content-between align-items-center px-2 mt-2 pb-1">
                        <span class="menu-detail-item-price">\u20B9${item.price}</span>
                        <button class="btn btn-warning btn-sm font-weight-bold text-white rounded-pill px-3" 
                            onclick="addToCart(${item.id}, '${item.name}', ${item.price}, '${item.img}')">
                            <i class="fas fa-plus mr-1"></i> Add
                        </button>
                    </div>
                </div>
            `;
            container.appendChild(col);
        });
    }
    $('#categoryMenuModal').modal('show');
}

// Add Item to cart
function addToCart(id, name, price, img) {
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ id, name, price, img, quantity: 1 });
    }
    localStorage.setItem('foodigoCart', JSON.stringify(cart));
    updateCartUI();

    // Visual effect on floating cart button
    const cartBtn = document.getElementById('floatingCartButton');
    if (cartBtn) {
        cartBtn.style.transform = 'scale(1.25)';
        setTimeout(() => {
            cartBtn.style.transform = 'scale(1)';
        }, 200);
    }
}

// Adjust quantity inside drawer
function updateCartQuantity(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
    }
    localStorage.setItem('foodigoCart', JSON.stringify(cart));
    updateCartUI();
}

// Toggle drawer state
function toggleCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    if (drawer) {
        drawer.classList.toggle('open');
    }
}

// Open drawer state
function openCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    if (drawer) {
        drawer.classList.add('open');
    }
}

// Redraw UI components
function updateCartUI() {
    const badge = document.getElementById('cartCountBadge');
    const emptyView = document.getElementById('emptyCartView');
    const itemsList = document.getElementById('cartItemsList');
    const footer = document.getElementById('cartDrawerFooter');

    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (badge) badge.textContent = totalQty;

    if (cart.length === 0) {
        if (emptyView) emptyView.style.display = 'block';
        if (itemsList) itemsList.style.display = 'none';
        if (footer) footer.style.display = 'none';
    } else {
        if (emptyView) emptyView.style.display = 'none';
        if (itemsList) {
            itemsList.style.display = 'block';
            itemsList.innerHTML = "";
            cart.forEach(item => {
                const element = document.createElement('div');
                element.className = 'cart-item-card';
                element.innerHTML = `
                    <img src="${item.img}" class="cart-item-img" alt="${item.name}">
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">\u20B9${item.price}</div>
                    </div>
                    <div class="quantity-controls ml-2">
                        <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, -1)">-</button>
                        <span class="quantity-val">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, 1)">+</button>
                    </div>
                `;
                itemsList.appendChild(element);
            });
        }
        if (footer) footer.style.display = 'block';
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const subtotalVal = document.getElementById('cartSubtotal');
    const totalVal = document.getElementById('cartTotal');
    if (subtotalVal) subtotalVal.textContent = `\u20B9${subtotal}`;
    if (totalVal) totalVal.textContent = `\u20B9${subtotal}`;
}

// Open checkout form
function openCheckoutModal() {
    const user = localStorage.getItem('currentUser');
    if (!user) {
        // Enforce login (allowSkip = false)
        // Set callback to resume checkout after successful login
        showLoginModal(false, () => {
            // Once user logs in, resume checkout modal
            openCheckoutModal();
        });
        return;
    }

    const drawer = document.getElementById('cartDrawer');
    if (drawer) drawer.classList.remove('open');

    // Auto-prefill values if present
    const parsedUser = JSON.parse(user);
    const checkoutNameInput = document.getElementById('checkoutName');
    const checkoutPhoneInput = document.getElementById('checkoutPhone');
    const checkoutAddressInput = document.getElementById('checkoutAddress');

    // Retrieve users list database from LocalStorage to get stored address
    let userAddress = "";
    const username = parsedUser.contact;
    const savedDb = localStorage.getItem('users_database');
    if (savedDb) {
        try {
            const db = JSON.parse(savedDb);
            const fullRecord = db.find(u => u.username.toLowerCase() === username.toLowerCase());
            if (fullRecord) {
                userAddress = fullRecord.address || "";
            }
        } catch (e) {
            console.error(e);
        }
    }

    if (checkoutNameInput && !checkoutNameInput.value) {
        checkoutNameInput.value = parsedUser.name || "";
    }

    if (checkoutPhoneInput && !checkoutPhoneInput.value) {
        const digits = username.replace(/\D/g, '');
        if (digits.length === 10) {
            checkoutPhoneInput.value = digits;
        } else if (/^\d+$/.test(username)) {
            checkoutPhoneInput.value = username;
        }
    }

    if (checkoutAddressInput && !checkoutAddressInput.value) {
        checkoutAddressInput.value = userAddress;
    }

    $('#checkoutModal').modal('show');
    resetPromoUI();
    updateCheckoutTotal();
}

// Reset promo messages
function resetPromoUI() {
    const successMsg = document.getElementById('promoSuccessMessage');
    const errorMsg = document.getElementById('promoErrorMessage');
    const promoLine = document.getElementById('checkoutPromoDiscountLine');
    if (successMsg) successMsg.classList.add('d-none');
    if (errorMsg) errorMsg.classList.add('d-none');
    if (promoLine) promoLine.style.display = 'none';
}

// Apply voucher discount logic
function applyPromoCode() {
    const promoInput = document.getElementById('promoCodeInput');
    if (!promoInput) return;
    const code = promoInput.value.trim().toUpperCase();
    const successMsg = document.getElementById('promoSuccessMessage');
    const errorMsg = document.getElementById('promoErrorMessage');

    resetPromoUI();

    const vouchers = {
        "FOODIEGO50": { type: "percent", value: 50, minCart: 0, maxLimit: 300, desc: "FOODIEGO50 Voucher applied! Flat 50% discount." },
        "WELCOME100": { type: "flat", value: 100, minCart: 300, maxLimit: 100, desc: "WELCOME100 Voucher applied! Flat \u20B9100 Off." },
        "GOLDEN25": { type: "percent", value: 25, minCart: 150, maxLimit: 150, desc: "GOLDEN25 Voucher applied! 25% Off up to \u20B9150." },
        "SAVE10": { type: "percent", value: 10, minCart: 0, maxLimit: 100, desc: "SAVE10 Voucher applied! 10% discount." },
        "FEAST20": { type: "percent", value: 20, minCart: 100, maxLimit: 150, desc: "FEAST20 Voucher applied! 20% discount." },
        "DELISH30": { type: "percent", value: 30, minCart: 200, maxLimit: 200, desc: "DELISH30 Voucher applied! 30% discount." },
        "SUPER40": { type: "percent", value: 40, minCart: 250, maxLimit: 250, desc: "SUPER40 Voucher applied! 40% discount." }
    };

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (vouchers[code]) {
        const item = vouchers[code];
        if (subtotal < item.minCart) {
            if (errorMsg) {
                errorMsg.textContent = `Voucher needs a minimum cart value of \u20B9${item.minCart}!`;
                errorMsg.classList.remove('d-none');
            }
            activeDiscount = { code: "", type: "", value: 0, minCart: 0, maxLimit: Infinity, desc: "" };
        } else {
            activeDiscount = { code, ...item };
            if (successMsg) {
                successMsg.textContent = item.desc;
                successMsg.classList.remove('d-none');
            }
            updateCheckoutTotal();
        }
    } else {
        activeDiscount = { code: "", type: "", value: 0, minCart: 0, maxLimit: Infinity, desc: "" };
        if (errorMsg) {
            errorMsg.textContent = "Invalid Voucher Code! Try SAVE10, FEAST20, or FOODIEGO50.";
            errorMsg.classList.remove('d-none');
        }
        updateCheckoutTotal();
    }
}

// Select and apply coupon from the list
function selectCouponCode(code) {
    const promoInput = document.getElementById('promoCodeInput');
    if (promoInput) {
        promoInput.value = code;
        applyPromoCode();
    }
}

// Compute checkout details
function updateCheckoutTotal() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const subtotalEl = document.getElementById('checkoutSubtotal');
    if (subtotalEl) subtotalEl.textContent = `\u20B9${subtotal}`;

    // Payment method online discount (5%)
    const paymentOnline = document.getElementById('paymentOnline');
    const isOnline = paymentOnline ? paymentOnline.checked : false;
    const onlineDiscountLine = document.getElementById('checkoutOnlineDiscountLine');
    let onlineDiscount = 0;

    if (isOnline) {
        onlineDiscount = Math.round(subtotal * 0.05);
        const onlineValInput = document.getElementById('checkoutOnlineDiscount');
        if (onlineValInput) onlineValInput.textContent = `-\u20B9${onlineDiscount}`;
        if (onlineDiscountLine) onlineDiscountLine.style.display = 'flex';
    } else {
        if (onlineDiscountLine) onlineDiscountLine.style.display = 'none';
    }

    // Voucher discounts
    let promoDiscount = 0;
    const grandValue = subtotal - onlineDiscount;
    const promoDiscountLine = document.getElementById('checkoutPromoDiscountLine');

    if (activeDiscount.code) {
        if (activeDiscount.type === "percent") {
            promoDiscount = Math.round(grandValue * (activeDiscount.value / 100));
            if (promoDiscount > activeDiscount.maxLimit) {
                promoDiscount = activeDiscount.maxLimit;
            }
        } else if (activeDiscount.type === "flat") {
            promoDiscount = activeDiscount.value;
        }

        if (promoDiscount > grandValue) {
            promoDiscount = grandValue;
        }

        const promoLabel = document.querySelector('#checkoutPromoDiscountLine span:first-child');
        const promoValEl = document.getElementById('checkoutPromoDiscount');
        if (promoLabel) promoLabel.textContent = `Voucher (${activeDiscount.code}):`;
        if (promoValEl) promoValEl.textContent = `-\u20B9${promoDiscount}`;
        if (promoDiscountLine) promoDiscountLine.style.display = 'flex';
    } else {
        if (promoDiscountLine) promoDiscountLine.style.display = 'none';
    }

    const finalTotal = grandValue - promoDiscount;
    const grandTotalEl = document.getElementById('checkoutGrandTotal');
    if (grandTotalEl) grandTotalEl.textContent = `\u20B9${Math.max(0, finalTotal)}`;

    // Update submit button text dynamically based on payment method
    const submitBtn = document.getElementById('submitOrderBtn');
    if (submitBtn) {
        if (isOnline) {
            submitBtn.textContent = 'Pay Now';
        } else {
            submitBtn.textContent = 'Place Order';
        }
    }
}

// Handle billing form submission
function handleOrderSubmission(event) {
    event.preventDefault();

    const address = document.getElementById('checkoutAddress').value;
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const paymentOnline = document.getElementById('paymentOnline');
    const isOnline = paymentOnline ? paymentOnline.checked : false;
    const onlineDiscount = isOnline ? Math.round(subtotal * 0.05) : 0;

    let promoDiscount = 0;
    const grandValue = subtotal - onlineDiscount;
    if (activeDiscount.code) {
        if (activeDiscount.type === "percent") {
            promoDiscount = Math.round(grandValue * (activeDiscount.value / 100));
            if (promoDiscount > activeDiscount.maxLimit) {
                promoDiscount = activeDiscount.maxLimit;
            }
        } else if (activeDiscount.type === "flat") {
            promoDiscount = activeDiscount.value;
        }
        if (promoDiscount > grandValue) {
            promoDiscount = grandValue;
        }
    }

    const finalPaid = Math.max(0, grandValue - promoDiscount);
    const orderId = `#FD-${Math.floor(100000 + Math.random() * 900000)}`;

    if (isOnline) {
        // Save pending order details to localStorage
        const pendingOrderObj = {
            orderId: orderId,
            address: address,
            finalPaid: finalPaid,
            name: document.getElementById('checkoutName').value,
            phone: document.getElementById('checkoutPhone').value
        };
        localStorage.setItem('pendingOrder', JSON.stringify(pendingOrderObj));

        // Hide checkout modal and redirect to payment portal
        $('#checkoutModal').modal('hide');
        window.location.href = 'payment-portal.html';
        return;
    }

    document.getElementById('successOrderId').textContent = orderId;
    document.getElementById('successOrderAddress').textContent = address;
    document.getElementById('successOrderTotal').textContent = `\u20B9${finalPaid}`;

    $('#checkoutModal').modal('hide');
    $('#orderSuccessModal').modal('show');
}

// Reset cart state and UI on finish
function clearCartAndReset() {
    cart = [];
    activeDiscount = { code: "", type: "", value: 0, minCart: 0, maxLimit: Infinity, desc: "" };

    const promoInput = document.getElementById('promoCodeInput');
    if (promoInput) promoInput.value = "";

    const form = document.getElementById('checkoutForm');
    if (form) form.reset();

    resetPromoUI();
    localStorage.removeItem('foodigoCart');
    updateCartUI();
}

// Check for redirected payment success orders on page load
window.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('ref') === 'paymentSuccess') {
        const lastOrder = localStorage.getItem('lastCompletedOrder');
        if (lastOrder) {
            const orderInfo = JSON.parse(lastOrder);

            // Populate success modal labels
            const successOrderId = document.getElementById('successOrderId');
            const successOrderAddress = document.getElementById('successOrderAddress');
            const successOrderTotal = document.getElementById('successOrderTotal');

            if (successOrderId) successOrderId.textContent = orderInfo.orderId;
            if (successOrderAddress) successOrderAddress.textContent = orderInfo.address;
            if (successOrderTotal) successOrderTotal.textContent = `\u20B9${orderInfo.finalPaid}`;

            // Show the modal
            $('#orderSuccessModal').modal('show');

            // Clean up temporary local storage variables and URL query parameter to prevent loop
            localStorage.removeItem('lastCompletedOrder');
            window.history.replaceState({}, document.title, window.location.pathname);

            // Re-render UI to make sure checkout items/count badge is empty
            clearCartAndReset();
        }
    }
});

// Configure order success modal to fire celebratory party popper confetti
$(document).ready(function () {
    $('#orderSuccessModal').on('shown.bs.modal', function () {
        triggerOrderConfetti();
    });
});

function triggerOrderConfetti() {
    if (typeof confetti === 'function') {
        // Center burst
        confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 }
        });

        // Side left cannon
        setTimeout(() => {
            confetti({
                particleCount: 60,
                angle: 60,
                spread: 55,
                origin: { x: 0, y: 0.8 }
            });
        }, 200);

        // Side right cannon
        setTimeout(() => {
            confetti({
                particleCount: 60,
                angle: 120,
                spread: 55,
                origin: { x: 1, y: 0.8 }
            });
        }, 350);
    }
}
