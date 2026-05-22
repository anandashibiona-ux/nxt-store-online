import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Lock,
  ArrowLeft,
  MessageCircle,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import styles from './Checkout.module.css';

const Checkout = () => {
  const { cart } = useShop();
  const navigate = useNavigate();
  const [status, setStatus] = useState('idle');

  const calculateTotal = () => {
    const total = cart.reduce((acc, item) => {
      const numericPrice = parseFloat(item.price.replace(/[$,]/g, '')) || 0;
      return acc + numericPrice;
    }, 0);
    return total.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    });
  };
  // Function: Extracts numeric price from strings, totals them up, and reformats them as a USD currency string.

  const handlePayment = (e) => {
    e.preventDefault();
    setStatus('processing');
    setTimeout(() => setStatus('success'), 2000);
  };
  // Function: Simulates card processing. Prevents page reload, sets status to 'processing' to show loader, and transitions to 'success' after 2 seconds.

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => navigate('/cart')}>
        {/* Redirect: Uses navigate hook to send user back to the cart page */}
        <ArrowLeft size={16} /> Back to Bag
      </button>

      <div className={styles.checkoutWrapper}>
        <div className={styles.header}>
          <Lock size={28} className={styles.secureIcon} />
          <h1>
            Secure <span className="text-gradient">Checkout</span>
          </h1>
          <p>Card Payment Only. Amount due: {calculateTotal()}</p>
        </div>

        {status === 'success' ? (
          <div className={styles.successState}>
            <CheckCircle2 size={60} className={styles.successIcon} />
            <h2>Payment Successful</h2>
            <p>Your luxury timepiece order has been confirmed.</p>
            <button
              className={styles.returnBtn}
              onClick={() => navigate('/collections')}
            >
              {/* Redirect: Navigates user back to the collections gallery after a successful purchase */}
              Return to Collection
            </button>
          </div>
        ) : (
          <form className={styles.paymentForm} onSubmit={handlePayment}>
            <div className={styles.inputGroup}>
              <label>Name on Card</label>
              <input type="text" placeholder="e.g. John Doe" required />
            </div>

            <div className={styles.inputGroup}>
              <label>Card Number</label>
              <input
                type="text"
                placeholder="0000 0000 0000 0000"
                maxLength="19"
                required
              />
            </div>

            <div className={styles.row}>
              <div className={styles.inputGroup}>
                <label>Expiry</label>
                <input type="text" placeholder="MM/YY" maxLength="5" required />
              </div>
              <div className={styles.inputGroup}>
                <label>CVC</label>
                <input
                  type="password"
                  placeholder="123"
                  maxLength="4"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className={styles.payBtn}
              disabled={status === 'processing'}
            >
              {status === 'idle' ? (
                `AUTHORIZE ${calculateTotal()}`
              ) : (
                <>
                  <Loader2 size={18} className={styles.spinner} /> PROCESSING...
                </>
              )}
            </button>
          </form>
        )}

        <div className={styles.helpSection}>
          <p>Need assistance with your high-value acquisition?</p>
          <a
            href="https://wa.me/917569926990"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.whatsappLink}
          >
            {/* Redirect: Opens a new tab directly to WhatsApp for private concierge */}
            <MessageCircle size={18} /> Contact Private Concierge
          </a>
        </div>
      </div>
    </div>
  );
};

export default Checkout;