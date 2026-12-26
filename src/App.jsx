import { useState, useEffect } from "react";
import "./index.css";
import DeliveryAddress from "./DeliveryAddress";
import ProductDetails from "./ProductDetails";
import SignUp from "./SignUp";
import Login from "./Login";
import { API_URL, apiFetch } from "./api";

const CART_ICON = "\u{1F6D2}";
const HEART_ON = "\u2764\uFE0F";
const HEART_OFF = "\u{1F90D}";

// Shown until the backend answers (a free server can take a minute to wake)
const starterProducts = [
  {
    id: 1,
    name: "SHUFFLE BACKPACK",
    price: 55,
    category: "bags",
    image: "https://www.mheecha.com/mc/wp-content/uploads/2022/12/front_black_grey.jpg",
    description: "Stylish and durable backpack for everyday use.",
  },
  {
    id: 2,
    name: "MacBook AIR M4",
    price: 900,
    category: "electronics",
    image: "https://xovvdk.infiniteuploads.cloud/2025/06/apple-macbook-air-lineup-250305.jpg",
    description: "Powerful laptop for work, study and entertainment.",
  },
  {
    id: 3,
    name: "Headphones",
    price: 99,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    description: "High-quality headphones with clear sound.",
  },
  {
    id: 4,
    name: "Nike Blazer Mid '77",
    price: 100,
    category: "shoes",
    image: "https://static.nike.com/a/images/t_default/2e804831-c1b5-4ae7-a88e-40b47b6e7b58/NIKE+BLAZER+MID+%2777+%28GS%29.png",
    description: "Classic Nike Blazer Mid '77 sneaker with vintage style.",
  },
  {
    id: 5,
    name: "T-Shirt",
    price: 25,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    description: "Comfortable cotton T-shirt for everyday wear.",
  },
  {
    id: 6,
    name: "Fitness Tracker",
    price: 120,
    category: "electronics",
    image: "https://www.hustleclub.co.in/cdn/shop/files/1-2026-06-14T002707.890.png",
    description: "The WHOOP CR7 fitness band pairs the screenless WHOOP 5.0 / MG biometric tracker",
  },
  {
    id: 8,
    name: "Jacket",
    price: 85,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
    description: "Warm and stylish jacket.",
  },
  {
    id: 9,
    name: "Iphone 18 promax",
    price: 1299,
    category: "mobiles",
    image: "https://cdn2.blanxer.com/uploads/682feff88c633f25b4c7ce32/product_image-apple-iphpne-18-pro-max-burgundy-8314.webp",
    description: "Modern smartphone with powerful performance.",
  },
  {
    id: 10,
    name: "Playstation Controller",
    price: 59,
    category: "gaming",
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=800&q=80",
    description: "Comfortable controller for gaming.",
  },
  {
    id: 11,
    name: "Modern Chair",
    price: 150,
    category: "home",
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80",
    description: "Comfortable modern chair for home or office.",
  },
  {
    id: 12,
    name: "Leather Bag",
    price: 200,
    category: "bags",
    image: "https://cdn.media.amplience.net/i/frasersdev/70310403_o_a2.jpg?v=20250821163748",
    description: "Premium leather bag with stylish design.",
  },
  {
    id: 13,
    name: "Hoodie",
    price: 45,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    description: "Soft and warm hoodie for everyday wear.",
  },
  {
    id: 14,
    name: "CR7 Jersey",
    price: 60,
    category: "fashion",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEyrBamWW2lzktZlsZ6XIF4oD9uo7uM_wAsD44jKbouaIaJOs33J2_2F4&s=10",
    description: "Cristiano Ronaldo jersey",
  },
];

const categoryList = [
  ["all", "\u{1F6CD}\uFE0F", "All"],
  ["electronics", "\u{1F4BB}", "Electronics"],
  ["fashion", "\u{1F455}", "Fashion"],
  ["shoes", "\u{1F45F}", "Shoes"],
  ["bags", "\u{1F392}", "Bags"],
  ["mobiles", "\u{1F4F1}", "Mobiles"],
  ["gaming", "\u{1F3AE}", "Gaming"],
  ["home", "\u{1FA91}", "Home"],
  ["liked", "\u2764\uFE0F", "Liked"],
];

function App() {
  const [products, setProducts] = useState(starterProducts);

  useEffect(() => {
    if (!API_URL) return;
    apiFetch("/api/products")
      .then((list) => {
        if (Array.isArray(list) && list.length > 0) setProducts(list);
      })
      .catch(() => {});
  }, []);

  const [user, setUser] = useState(() => {
    try {
      return localStorage.getItem("token")
        ? JSON.parse(localStorage.getItem("user"))
        : null;
    } catch {
      return null;
    }
  });
  const [authMode, setAuthMode] = useState("login");
  const [ordering, setOrdering] = useState(false);

  const logIn = ({ token, user }) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    setUser(user);
  };

  const logOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  const goTo = (id) => {
    setCartOpen(false);
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  };

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const [liked, setLiked] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("likedProducts")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("likedProducts", JSON.stringify(liked));
  }, [liked]);

  const toggleLike = (id) => {
    setLiked((current) =>
      current.includes(id)
        ? current.filter((x) => x !== id)
        : [...current, id]
    );
  };

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id);

      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  const increaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  };

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "all" ||
      (category === "liked"
        ? liked.includes(product.id)
        : product.category === category);

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.description.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const checkout = async () => {
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    if (!user) {
      alert("Please log in to place your order.");
      goTo("signup");
      return;
    }

    let delivery;
    try {
      delivery = JSON.parse(localStorage.getItem("address"));
    } catch {
      delivery = null;
    }
    if (!delivery) {
      alert("Please save your delivery address first.");
      goTo("delivery");
      return;
    }

    setOrdering(true);
    try {
      const order = await apiFetch("/api/orders", {
        token: localStorage.getItem("token"),
        body: {
          items: cart.map(({ id, quantity }) => ({ id, quantity })),
          phone: delivery.phone,
          city: delivery.city,
          address: delivery.name + ", " + delivery.fullAddress,
        },
      });
      alert(
        "Order #" + order.id + " placed!\n\nTotal: $" + order.total.toFixed(2)
      );
      setCart([]);
      setCartOpen(false);
    } catch (error) {
      if (error.status === 401) logOut();
      alert(error.message);
    } finally {
      setOrdering(false);
    }
  };

  return (
    <div className="app">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="logo">{CART_ICON} MyStore</div>

        <button
          type="button"
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? "\u2715" : "\u2630"}
        </button>

        <nav
          className={menuOpen ? "nav-links open" : "nav-links"}
          onClick={() => setMenuOpen(false)}
        >
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#categories">Categories</a>
          <a href="#signup">{user ? "Account" : "Log In"}</a>
          <a href="#delivery">Delivery Address</a>

          <button
            type="button"
            className="cart-nav-button"
            onClick={() => setCartOpen(true)}
          >
            {CART_ICON} Cart
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount}</span>
            )}
          </button>
        </nav>

        <div className="search">
          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                setCategory("all");
                document.getElementById("products").scrollIntoView({
                  behavior: "smooth",
                });
              }
            }}
          />
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Welcome to MyStore</h1>
          <p>Discover amazing products at the best prices.</p>

          <button
            type="button"
            onClick={() =>
              document.getElementById("products").scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Shop Now
          </button>
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="category-section">
        <h2>Shop by Category</h2>

        <div className="categories">
          {categoryList.map(([value, icon, label]) => (
            <button
              type="button"
              key={value}
              className={
                category === value ? "category-card active" : "category-card"
              }
              onClick={() => setCategory(value)}
            >
              <span className="category-icon">{icon}</span>
              <span className="category-label">{label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="products-section">
        <h2>Our Products</h2>

        {search && (
          <p>
            {filteredProducts.length} result(s) for "{search}"{" "}
            <button type="button" onClick={() => setSearch("")}>
              Clear
            </button>
          </p>
        )}

        <div className="products">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="product-card" key={product.id}>
                <button
                  type="button"
                  className="like-btn"
                  onClick={() => toggleLike(product.id)}
                >
                  {liked.includes(product.id) ? HEART_ON : HEART_OFF}
                </button>

                <img
                  src={product.image}
                  alt={product.name}
                  onClick={() => setSelected(product)}
                  style={{ cursor: "pointer" }}
                />
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <h4>${product.price}</h4>

                <button type="button" onClick={() => setSelected(product)}>
                  View Details
                </button>

                <button type="button" onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
              </div>
            ))
          ) : (
            <p className="no-products">No products found.</p>
          )}
        </div>
      </section>

      {/* SIGNUP */}
      <section id="signup" className="signup-section">
        {user ? (
          <div className="su-card">
            <h2>Hi, {user.name}</h2>
            <p className="su-sub">You are logged in as {user.email}.</p>
            <button type="button" className="su-submit" onClick={logOut}>
              Log out
            </button>
          </div>
        ) : (
          <>
            {authMode === "login" ? (
              <Login onAuth={logIn} />
            ) : (
              <SignUp onAuth={logIn} />
            )}
            <button
              type="button"
              className="su-switch"
              onClick={() =>
                setAuthMode(authMode === "login" ? "signup" : "login")
              }
            >
              {authMode === "login"
                ? "New here? Create an account"
                : "Already have an account? Log in"}
            </button>
          </>
        )}
      </section>

      {/* DELIVERY */}
      <section id="delivery">
        <DeliveryAddress />
      </section>

      {/* CART */}
      {cartOpen && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}>
          <div
            className="cart-box"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cart-header">
              <h2>Your Cart</h2>

              <button type="button" onClick={() => setCartOpen(false)}>
                {"\u2715"}
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <div className="empty-icon">{CART_ICON}</div>
                <p>Your cart is empty.</p>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <h3>{item.name}</h3>
                      <p>${item.price.toFixed(2)} each</p>

                      <div className="cart-controls">
                        <button
                          type="button"
                          onClick={() => decreaseQuantity(item.id)}
                        >
                          -
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          onClick={() => increaseQuantity(item.id)}
                        >
                          +
                        </button>

                        <button
                          type="button"
                          className="remove"
                          onClick={() => removeFromCart(item.id)}
                        >
                          Remove
                        </button>
                      </div>

                      <strong>
                        ${(item.price * item.quantity).toFixed(2)}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="cart-total">
                  <strong>Total:</strong>
                  <strong>${cartTotal.toFixed(2)}</strong>
                </div>

                <button
                  type="button"
                  className="checkout-button"
                  onClick={checkout}
                  disabled={ordering}
                >
                  {ordering ? "Placing order..." : "Checkout"}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* PRODUCT DETAILS POPUP */}
      <ProductDetails
        product={selected}
        onClose={() => setSelected(null)}
        onAddToCart={addToCart}
      />

      <footer>
        <p>&copy; 2026 MyStore. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;