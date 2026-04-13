'use client';
import { useState } from 'react';
import Link from 'next/link';
import styles from './RestaurantDetail.module.css';
import { MenuItem, CartItem } from '@/types';

const menuData: MenuItem[] = [
  {
    id: '1',
    name: 'Caprice',
    description: 'tomato sauce, cheese, ham, mushrooms, oregano',
    price: 1500,
    originalPrice: 2000,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=120&h=90&fit=crop',
    category: 'Pizza',
  },
  {
    id: '2',
    name: "Children's Pizza - Large",
    description: 'tomato sauce, cheese, ham, olives',
    price: 2100,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=120&h=90&fit=crop',
    category: 'Pizza',
  },
  {
    id: '3',
    name: 'Cheese Pizza',
    description: 'tomato sauce, cheese, ham, mushrooms, oregano',
    price: 2300,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=120&h=90&fit=crop',
    category: 'Pizza',
  },
  {
    id: '4',
    name: 'Double Cheese',
    description: 'tomato sauce, cheese, ham, olives',
    price: 1350,
    image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=120&h=90&fit=crop',
    category: 'Pizza',
  },
  {
    id: '5',
    name: 'Caprice',
    description: 'tomato sauce, cheese, ham, mushrooms, oregano',
    price: 1500,
    originalPrice: 2000,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=120&h=90&fit=crop',
    category: 'Cold Appetizers',
  },
  {
    id: '6',
    name: "Children's Pizza - Large",
    description: 'tomato sauce, cheese, ham, olives',
    price: 2100,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=120&h=90&fit=crop',
    category: 'Cold Appetizers',
  },
  {
    id: '7',
    name: 'Cheese Pizza',
    description: 'tomato sauce, cheese, ham, mushrooms, oregano',
    price: 2300,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=120&h=90&fit=crop',
    category: 'Cold Appetizers',
  },
  {
    id: '8',
    name: 'Double Cheese',
    description: 'tomato sauce, cheese, ham, olives',
    price: 1350,
    image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=120&h=90&fit=crop',
    category: 'Cold Appetizers',
  },
  {
    id: '9',
    name: 'Mango Smoothie',
    description: 'Fresh mango, yogurt, honey',
    price: 650,
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=120&h=90&fit=crop',
    category: 'Beverages',
  },
  {
    id: '10',
    name: 'Lemon Ice Tea',
    description: 'Fresh lemon, tea, sugar',
    price: 450,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=120&h=90&fit=crop',
    category: 'Beverages',
  },
];

const categories = ['Pizza', 'Cold Appetizers', 'Beverages', 'Menu'];

export default function RestaurantDetail({ restaurantId }: { restaurantId: string }) {
  const [activeTab, setActiveTab] = useState<string>('Menu');
  const [activeCategory, setActiveCategory] = useState<string>('Pizza');
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: '2',
      name: 'Crunch Bites',
      price: 2100,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=60&h=60&fit=crop',
    },
  ]);
  const [orderType, setOrderType] = useState<string>('Delivery');

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [
        ...prev,
        { id: item.id, name: item.name, price: item.price, quantity: 1, image: item.image },
      ];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const subtotal = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);
  const serviceFee = 10;
  const vat = 100;
  const total = subtotal + serviceFee + vat;

  const filteredItems = menuData.filter((m) => m.category === activeCategory);
  const groupedItems: Record<string, MenuItem[]> = {};
  menuData.forEach((item) => {
    if (!groupedItems[item.category]) groupedItems[item.category] = [];
    groupedItems[item.category].push(item);
  });

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link>
          <span> › </span>
          <span>Fuòco</span>
        </div>

        <div className={styles.restaurantHeader}>
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=200&h=160&fit=crop"
            alt="Fuòco"
            className={styles.restaurantImg}
          />
          <div className={styles.restaurantInfo}>
            <div className={styles.ratingRow}>
              <span className={styles.stars}>★★★★★</span>
              <span className={styles.ratingText}>Awesome (4.7)</span>
            </div>
            <h1 className={styles.restaurantName}>Fuòco</h1>
            <p className={styles.restaurantCuisine}>European & Italian Cuisine</p>
            <div className={styles.locationRow}>
              <span>📍</span>
              <span>Islamabad</span>
            </div>
            <div className={styles.actionRow}>
              <button className={styles.actionBtn}>↑ Share</button>
              <button className={styles.actionBtn}>♡ Save</button>
            </div>
          </div>
        </div>

        <div className={styles.tabBar}>
          {['Menu', 'Reserve Table', 'Restaurant Info'].map((tab) => (
            <button
              key={tab}
              className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className={styles.main}>
          <div className={styles.menuSection}>
            <div className={styles.categoryTabs}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`${styles.catTab} ${activeCategory === cat ? styles.catTabActive : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {Object.entries(groupedItems).map(([category, items]) => (
              <div key={category} className={styles.categoryGroup}>
                <h2 className={styles.categoryTitle}>{category}</h2>
                <div className={styles.menuGrid}>
                  {items.map((item) => {
                    const cartItem = cart.find((c) => c.id === item.id);
                    return (
                      <div key={item.id} className={styles.menuItem}>
                        <img src={item.image} alt={item.name} className={styles.menuItemImg} />
                        <div className={styles.menuItemInfo}>
                          <h4 className={styles.menuItemName}>{item.name}</h4>
                          <p className={styles.menuItemDesc}>{item.description}</p>
                          <div className={styles.menuItemPriceRow}>
                            <span className={styles.menuItemPrice}>Rs. {item.price.toLocaleString()}</span>
                            {item.originalPrice && (
                              <span className={styles.menuItemOldPrice}>Rs. {item.originalPrice.toLocaleString()}</span>
                            )}
                          </div>
                        </div>
                        <div className={styles.menuItemAction}>
                          {cartItem && cartItem.quantity > 0 ? (
                            <div className={styles.qtyControl}>
                              <button onClick={() => updateQty(item.id, -1)} className={styles.qtyBtn}>−</button>
                              <span className={styles.qtyNum}>{cartItem.quantity}</span>
                              <button onClick={() => updateQty(item.id, 1)} className={styles.qtyBtn}>+</button>
                            </div>
                          ) : (
                            <button onClick={() => addToCart(item)} className={styles.addBtn}>+</button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className={styles.cartPanel}>
            <div className={styles.orderTypeRow}>
              {['Delivery', 'Dine In', 'PickUp'].map((type) => (
                <button
                  key={type}
                  className={`${styles.orderTypeBtn} ${orderType === type ? styles.orderTypeBtnActive : ''}`}
                  onClick={() => setOrderType(type)}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className={styles.cartBox}>
              <h3 className={styles.cartTitle}>Your Items</h3>
              {cart.length === 0 ? (
                <p className={styles.emptyCart}>No items in cart</p>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className={styles.cartItem}>
                    <img src={item.image} alt={item.name} className={styles.cartItemImg} />
                    <div className={styles.cartItemInfo}>
                      <span className={styles.cartItemName}>{item.name}</span>
                      <span className={styles.cartItemQty}>Quantity: {item.quantity}</span>
                      <span className={styles.cartItemPrice}>Rs. {(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                    <div className={styles.qtyControl}>
                      <button onClick={() => updateQty(item.id, -1)} className={styles.qtyBtn}>−</button>
                      <span className={styles.qtyNum}>{item.quantity}</span>
                      <button onClick={() => updateQty(item.id, 1)} className={styles.qtyBtn}>+</button>
                    </div>
                  </div>
                ))
              )}

              <div className={styles.cartSummary}>
                <div className={styles.summaryRow}>
                  <span>Subtotal</span>
                  <span>Rs. {subtotal.toLocaleString()}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Service Fee</span>
                  <span>Rs. {serviceFee}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>VAT</span>
                  <span>Rs. {vat}</span>
                </div>
                <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                  <span>Total</span>
                  <span className={styles.totalAmount}>Rs. {total.toLocaleString()}</span>
                </div>
              </div>

              <Link href="/checkout" className={styles.checkoutBtn}>
                Confirm Payment & Address
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
