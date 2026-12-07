import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  ShoppingCart, Search, Heart, User, Menu, X,
  Star, Plus, Minus, Trash2, ArrowRight,
  Package, ShieldCheck, Truck, RefreshCw, LogOut,
  ShoppingBag, CheckCircle, AlertCircle
} from "lucide-react";

import {
  fetchProducts,
  fetchCategories,
  selectFilteredProducts,
  setSearchTerm,
  setSelectedCategory,
  setSortBy
} from "./features/products/productsSlice";

import {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
  selectCartItems,
  selectCartCount,
  selectSubtotal,
  selectDiscount,
  selectTax,
  selectFinalTotal
} from "./features/cart/cartsSlice";

import {
  login,
  logout,
  selectCurrentUser,
  selectIsAuthenticated
} from "./features/auth/authSlice";

import {
  placeOrder,
  selectAllOrders
} from "./features/orders/ordersSlice";

function App() {
  const dispatch = useDispatch();

  const products = useSelector(selectFilteredProducts);
  const categories = useSelector(state => state.products.categories);
  const productStatus = useSelector(state => state.products.status);
  const productError = useSelector(state => state.products.error);

  const cartItems = useSelector(selectCartItems);
  const cartCount = useSelector(selectCartCount);
  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const tax = useSelector(selectTax);
  const total = useSelector(selectFinalTotal);

  const user = useSelector(selectCurrentUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const orders = useSelector(selectAllOrders);

  const [cartOpen, setCartOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (productStatus === "idle") {
      dispatch(fetchProducts());
      dispatch(fetchCategories());
    }
  }, [dispatch, productStatus]);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    dispatch(login({
      email,
      password,
      name: customerName
    }));

    setLoginOpen(false);
    setMessage("");
    setEmail("");
    setPassword("");
    setCustomerName("");
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      setCartOpen(false);
      setLoginOpen(true);
      setMessage("Please login before checkout.");
      return;
    }

    if (cartItems.length === 0) return;

    dispatch(placeOrder({
      items: cartItems,
      subtotal,
      discount,
      tax,
      total,
      user
    }));

    dispatch(clearCart());
    setCartOpen(false);
    setMessage("Your order has been placed successfully!");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formatPrice = (price) =>
    "$" + Number(price || 0).toFixed(2);

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth"
    });
    setMobileMenu(false);
    setOrdersOpen(false);
  };

  return (
    <div className="app">

      {/* TOP ANNOUNCEMENT */}
      <div className="announcement">
        <Truck size={15} />
        Free shipping on orders above $50
        <span> | </span>
        <span>Welcome to SkyCart!</span>
      </div>

      {/* NAVBAR */}
      <header className="navbar">
        <div className="nav-inner">

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>

          <button className="logo" onClick={scrollToProducts}>
            <span className="logo-icon">
              <ShoppingBag size={25} />
            </span>
            Sky<span>Cart.</span>
          </button>

          <nav className={mobileMenu ? "nav-links active" : "nav-links"}>
            <button onClick={scrollToProducts}>Home</button>
            <button onClick={scrollToProducts}>Shop</button>
            <button onClick={() => setOrdersOpen(true)}>My Orders</button>
          </nav>

          <div className="nav-actions">
            <button
              className="nav-icon"
              onClick={() => setLoginOpen(true)}
              title="Account"
            >
              <User size={21} />
            </button>

            {isAuthenticated && (
              <span className="user-greeting">
                Hi, {user?.name}
              </span>
            )}

            {isAuthenticated && (
              <button
                className="nav-icon"
                title="Logout"
                onClick={() => dispatch(logout())}
              >
                <LogOut size={19} />
              </button>
            )}

            <button
              className="cart-button"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingCart size={21} />
              <span>Cart</span>
              <span className="cart-count">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">
            ✨ YOUR EVERYDAY SHOPPING DESTINATION
          </span>

          <h1>
            Discover Your
            <br />
            <span>Perfect Style.</span>
          </h1>

          <p>
            Explore amazing products, enjoy great deals
            and experience a smarter way to shop.
          </p>

          <button className="primary-btn" onClick={scrollToProducts}>
            Shop Now <ArrowRight size={19} />
          </button>

          <div className="hero-trust">
            <span><ShieldCheck size={17} /> Secure Shopping</span>
            <span><Truck size={17} /> Fast Delivery</span>
          </div>
        </div>

        <div className="hero-art">
          <div className="hero-circle"></div>
          <div className="hero-bag">
            <ShoppingBag size={110} strokeWidth={1.2} />
          </div>
          <div className="hero-tag">
            <span>Special Offer</span>
            <strong>Up to 30% OFF</strong>
          </div>
          <div className="hero-star star-one">✦</div>
          <div className="hero-star star-two">✧</div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="feature">
          <Truck size={28} />
          <div>
            <h4>Free Shipping</h4>
            <p>On orders over $50</p>
          </div>
        </div>

        <div className="feature">
          <ShieldCheck size={28} />
          <div>
            <h4>Secure Payment</h4>
            <p>100% secure checkout</p>
          </div>
        </div>

        <div className="feature">
          <RefreshCw size={28} />
          <div>
            <h4>Easy Returns</h4>
            <p>Hassle-free returns</p>
          </div>
        </div>

        <div className="feature">
          <Heart size={28} />
          <div>
            <h4>Quality Products</h4>
            <p>Carefully selected</p>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products-section" id="products">

        <div className="section-heading">
          <div>
            <span className="section-label">OUR COLLECTION</span>
            <h2>Explore Our Products<span>.</span></h2>
            <p>Find something you'll love.</p>
          </div>

          <div className="product-total">
            {products.length} Products
          </div>
        </div>

        {/* SEARCH AND SORT */}
        <div className="product-toolbar">

          <div className="search-box">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search products..."
              value={useSelector(state => state.products.searchTerm)}
              onChange={e => dispatch(setSearchTerm(e.target.value))}
            />
          </div>

          <select
            onChange={e => dispatch(setSortBy(e.target.value))}
            defaultValue="default"
            className="sort-select"
          >
            <option value="default">Sort By: Default</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {/* CATEGORY FILTER */}
        <div className="category-list">
          <button
            className="category-btn active"
            onClick={() => dispatch(setSelectedCategory("all"))}
          >
            All Products
          </button>

          {categories.map(category => (
            <button
              key={category}
              className="category-btn"
              onClick={() => dispatch(setSelectedCategory(category))}
            >
              {category}
            </button>
          ))}
        </div>

        {/* PRODUCT GRID */}
        {productStatus === "loading" && (
          <div className="loading">
            <div className="loader"></div>
            <h3>Loading amazing products...</h3>
            <p>Please wait a moment.</p>
          </div>
        )}

        {productStatus === "failed" && (
          <div className="empty-state">
            <AlertCircle size={45} />
            <h3>Unable to load products</h3>
            <p>{productError}</p>
            <button
              className="primary-btn"
              onClick={() => dispatch(fetchProducts())}
            >
              Try Again
            </button>
          </div>
        )}

        {productStatus === "succeeded" && products.length === 0 && (
          <div className="empty-state">
            <Search size={45} />
            <h3>No products found</h3>
            <p>Try another search or category.</p>
            <button
              className="primary-btn"
              onClick={() => {
                dispatch(setSearchTerm(""));
                dispatch(setSelectedCategory("all"));
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

        {productStatus === "succeeded" && products.length > 0 && (
          <div className="product-grid">
            {products.map(product => (
              <article className="product-card" key={product.id}>

                <div className="product-image">
                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                  />
                  <span className="product-category">
                    {product.category}
                  </span>
                </div>

                <div className="product-info">
                  <h3 title={product.title}>{product.title}</h3>

                  <div className="rating">
                    <Star size={15} fill="#F5A623" color="#F5A623" />
                    <strong>{product.rating?.rate || "N/A"}</strong>
                    <span>({product.rating?.count || 0} reviews)</span>
                  </div>

                  <div className="product-bottom">
                    <strong>{formatPrice(product.price)}</strong>

                    <button
                      className="add-cart-btn"
                      onClick={() => {
                        dispatch(addToCart(product));
                        setMessage("Product added to cart!");
                      }}
                      title="Add to cart"
                    >
                      <ShoppingCart size={18} />
                      Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* PROMO BANNER */}
      <section className="promo-banner">
        <div>
          <span>DON'T MISS OUT</span>
          <h2>Shopping made simple.</h2>
          <p>Discover your favourites at SkyCart today.</p>
        </div>

        <button onClick={scrollToProducts}>
          Explore Now <ArrowRight size={18} />
        </button>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <div>
            <h2 className="footer-logo">Sky<span>Cart.</span></h2>
            <p>Your everyday shopping destination.</p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <button onClick={scrollToProducts}>Home</button>
            <button onClick={scrollToProducts}>Shop</button>
            <button onClick={() => setOrdersOpen(true)}>My Orders</button>
          </div>

          <div>
            <h4>Customer Service</h4>
            <p>Secure Shopping</p>
            <p>Easy Returns</p>
            <p>Fast Delivery</p>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 SkyCart. All rights reserved.
          <span>Made with care ♡</span>
        </div>
      </footer>

      {/* CART DRAWER */}
      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <div className="cart-drawer" onClick={e => e.stopPropagation()}>

            <div className="drawer-header">
              <h2>Your Shopping Cart ({cartCount})</h2>
              <button onClick={() => setCartOpen(false)}>
                <X />
              </button>
            </div>

            <div className="cart-content">
              {cartItems.length === 0 ? (
                <div className="empty-state">
                  <ShoppingCart size={50} />
                  <h3>Your cart is empty</h3>
                  <p>Looks like you haven't added anything yet.</p>
                  <button
                    className="primary-btn"
                    onClick={() => setCartOpen(false)}
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cartItems.map(item => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.title} />

                    <div className="cart-item-info">
                      <h4>{item.title}</h4>
                      <strong>{formatPrice(item.price)}</strong>

                      <div className="quantity-control">
                        <button onClick={() => dispatch(decreaseQuantity(item.id))}>
                          <Minus size={14} />
                        </button>

                        <span>{item.quantity}</span>

                        <button onClick={() => dispatch(increaseQuantity(item.id))}>
                          <Plus size={14} />
                        </button>

                        <button
                          className="remove-btn"
                          onClick={() => dispatch(removeFromCart(item.id))}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="cart-summary">
                <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
                <div><span>Discount (10%)</span><strong className="discount">-{formatPrice(discount)}</strong></div>
                <div><span>Tax (5%)</span><strong>{formatPrice(tax)}</strong></div>
                <div className="grand-total"><span>Total</span><strong>{formatPrice(total)}</strong></div>

                <button className="checkout-btn" onClick={handleCheckout}>
                  Proceed to Checkout <ArrowRight size={18} />
                </button>

                <button
                  className="clear-cart-btn"
                  onClick={() => dispatch(clearCart())}
                >
                  Clear Cart
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* LOGIN MODAL */}
      {loginOpen && (
        <div className="overlay" onClick={() => setLoginOpen(false)}>
          <div className="login-modal" onClick={e => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => {
                setLoginOpen(false);
                setMessage("");
              }}
            >
              <X />
            </button>

            <div className="login-icon">
              <User size={30} />
            </div>

            <h2>Welcome to SkyCart</h2>
            <p>Login to continue shopping.</p>

            {message && <div className="form-message">{message}</div>}

            <form onSubmit={handleLogin}>
              <label>Your Name (optional)</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={customerName}
                onChange={e => setCustomerName(e.target.value)}
              />

              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />

              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />

              <button type="submit" className="checkout-btn">
                Login <ArrowRight size={18} />
              </button>
            </form>

            <p className="demo-note">
              Demo login: Enter any valid email and password.
            </p>
          </div>
        </div>
      )}

      {/* ORDER HISTORY */}
      {ordersOpen && (
        <div className="overlay" onClick={() => setOrdersOpen(false)}>
          <div className="orders-modal" onClick={e => e.stopPropagation()}>
            <div className="drawer-header">
              <h2>My Orders</h2>
              <button onClick={() => setOrdersOpen(false)}>
                <X />
              </button>
            </div>

            {!isAuthenticated ? (
              <div className="empty-state">
                <User size={45} />
                <h3>Please login first</h3>
                <button
                  className="primary-btn"
                  onClick={() => {
                    setOrdersOpen(false);
                    setLoginOpen(true);
                  }}
                >
                  Login
                </button>
              </div>
            ) : orders.length === 0 ? (
              <div className="empty-state">
                <Package size={45} />
                <h3>No orders yet</h3>
                <p>Your orders will appear here.</p>
              </div>
            ) : (
              <div className="order-list">
                {orders.map(order => (
                  <div className="order-card" key={order.id}>
                    <div className="order-top">
                      <strong>{order.orderNumber}</strong>
                      <span className="order-status">{order.status}</span>
                    </div>

                    <p>{new Date(order.date).toLocaleDateString()}</p>
                    <p>{order.items.length} different products</p>

                    <div className="order-bottom">
                      <strong>{formatPrice(order.total)}</strong>
                      <CheckCircle size={20} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* NOTIFICATION */}
      {message && !loginOpen && (
        <div className="toast">
          <CheckCircle size={19} />
          {message}
          <button onClick={() => setMessage("")}><X size={16} /></button>
        </div>
      )}

    </div>
  );
}

export default App;