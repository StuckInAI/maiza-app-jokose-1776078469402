'use client';
import { useState } from 'react';
import Link from 'next/link';
import styles from './CheckoutPage.module.css';
import { CartItem } from '@/types';

const initialCart: CartItem[] = [
  {
    id: '1',
    name: 'Crunch Bites',
    price: 2100,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=70&h=70&fit=crop',
  },
  {
    id: '2',
    name: 'Crunch Bites',
    price: 900,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=70&h=70&fit=crop',
  },
];

export default function CheckoutPage() {
  const [orderType, setOrderType] = useState<string>('Delivery');
  const [cart, setCart] = useState<CartItem[]>(initialCart);
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [saveInfo, setSaveInfo] = useState<boolean>(false);
  const [paymentMethod, setPaymentMethod] = useState<string>('mastercard');
  const [cardNo, setCardNo] = useState<string>('');
  const [expiry, setExpiry] = useState<string>('');
  const [cvc, setCvc] = useState<string>('');
  const [cardHolder, setCardHolder] = useState<string>('');
  const [saveCard, setSaveCard] = useState<boolean>(false);
  const [selectedTip, setSelectedTip] = useState<number>(50);

  const tips = [50, 100, 150, 200];

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const subtotal = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);
  const serviceFee = 50;
  const vat = 50;
  const total = subtotal + serviceFee + vat;

  const handleProceed = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Order placed successfully! Thank you.');
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link>
          <span> › </span>
          <Link href="/restaurant/1">Fuòco</Link>
          <span> › </span>
          <span>Checkout</span>
        </div>

        <div className={styles.orderTypeTabs}>
          {['Delivery', 'Dine In', 'PickUp'].map((type) => (
            <button
              key={type}
              className={`${styles.orderTypeTab} ${orderType === type ? styles.orderTypeTabActive : ''}`}
              onClick={() => setOrderType(type)}
            >
              {type}
            </button>
          ))}
        </div>

        <div className={styles.mainGrid}>
          <div className={styles.leftCol}>
            <div className={styles.estimatedTime}>
              <span className={styles.timeIcon}>🛵</span>
              <div>
                <p className={styles.timeLabel}>Estimated Serving time</p>
                <p className={styles.timeValue}>45 mins</p>
              </div>
            </div>

            <form className={styles.formSection} onSubmit={handleProceed}>
              <h3 className={styles.sectionTitle}>Personal Details</h3>
              <div className={styles.row2}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className={styles.input}
                    value={name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Enter Number</label>
                  <input
                    type="text"
                    placeholder="+92 313 6589 569"
                    className={styles.input}
                    value={phone}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)}
                  />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Email</label>
                <input
                  type="email"
                  placeholder="example@gmail.com"
                  className={styles.inputHalf}
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                />
              </div>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={saveInfo}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSaveInfo(e.target.checked)}
                />
                Save my information for next time. or{' '}
                <a href="/" className={styles.signInLink}>Sign in</a>
              </label>

              <h3 className={styles.sectionTitle}>Select A Payment Method</h3>
              <div className={styles.paymentOption}>
                <label className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="payment"
                    value="mastercard"
                    checked={paymentMethod === 'mastercard'}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPaymentMethod(e.target.value)}
                  />
                  <span>Mastercard</span>
                  <span className={styles.cardNum}>1234 **** **** ***2</span>
                  <span className={styles.cardIconBadge}>💳</span>
                </label>
              </div>
              <div className={styles.paymentOption}>
                <label className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="payment"
                    value="cash"
                    checked={paymentMethod === 'cash'}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPaymentMethod(e.target.value)}
                  />
                  <span>Pay In Cash</span>
                </label>
              </div>

              <h3 className={styles.sectionTitle}>Add Credit/Debit Card</h3>
              <div className={styles.row2}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Card No</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className={styles.input}
                    value={cardNo}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCardNo(e.target.value)}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Expiry Date</label>
                  <input
                    type="text"
                    placeholder="+92 313 6589 569"
                    className={styles.input}
                    value={expiry}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setExpiry(e.target.value)}
                  />
                </div>
              </div>
              <div className={styles.row2}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>CVC</label>
                  <input
                    type="text"
                    placeholder="256"
                    className={styles.input}
                    value={cvc}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCvc(e.target.value)}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Card Holder Name</label>
                  <input
                    type="text"
                    placeholder="Abdul Salam"
                    className={styles.input}
                    value={cardHolder}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCardHolder(e.target.value)}
                  />
                </div>
              </div>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={saveCard}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSaveCard(e.target.checked)}
                />
                Save this card for faster checkout next time.
              </label>

              <button type="submit" className={styles.proceedBtn}>Proceed</button>
            </form>
          </div>

          <div className={styles.rightCol}>
            <div className={styles.cartPanel}>
              <h3 className={styles.cartTitle}>Your Items</h3>
              {cart.map((item) => (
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
              ))}

              <div className={styles.tipSection}>
                <p className={styles.tipLabel}>Would You Like to Add a Tip?</p>
                <div className={styles.tipButtons}>
                  {tips.map((tip) => (
                    <button
                      key={tip}
                      className={`${styles.tipBtn} ${selectedTip === tip ? styles.tipBtnActive : ''}`}
                      onClick={() => setSelectedTip(tip)}
                      type="button"
                    >
                      PKR {tip}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.cartSummary}>
                <div className={styles.summaryRow}>
                  <span>Subtotal</span>
                  <span className={styles.summaryAmount}>PKR {subtotal.toLocaleString()}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Service Fee</span>
                  <span className={styles.summaryAmount}>PKR {serviceFee}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>VAT</span>
                  <span className={styles.summaryAmount}>PKR {vat}</span>
                </div>
                <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                  <span>Total</span>
                  <span className={styles.totalAmount}>PKR {total.toLocaleString()}</span>
                </div>
              </div>

              <button
                className={styles.checkoutBtn}
                onClick={() => alert('Proceeding to checkout...')}
                type="button"
              >
                Proceed To Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
