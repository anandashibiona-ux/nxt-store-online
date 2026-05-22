import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Trash2,
  Plus,
  Minus,
  MessageCircle,
  X,
  CreditCard,
  QrCode,
  Smartphone,
  MapPin,
  Edit3,
  CheckCircle,
  Loader2,
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import styles from './Cart.module.css';

const Cart = () => {
  const {
    cart = [],
    updateQuantity,
    removeFromCart,
    isLoggedIn,
    login,
    userProfile,
    savedAddresses,
    placeOrder,
  } = useShop();

  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState('login');

  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [shippingDetails, setShippingDetails] = useState({
    name: userProfile?.name || '',
    address: '',
    city: '',
    zip: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [upiId, setUpiId] = useState('');
  const [upiState, setUpiState] = useState('idle');

  const [whatsappNumber, setWhatsappNumber] = useState('+91');
  const [invoiceStatus, setInvoiceStatus] = useState('idle');
  const [finalPaidAmount, setFinalPaidAmount] = useState('0.00');

  const validCart = cart.filter((item) => item && item.ref);

  const formatItemPrice = (priceStr, qty) => {
    if (!priceStr) return '$0';
    const numericPrice = parseFloat(priceStr.replace(/[^0-9.-]+/g, ''));
    return `$${(numericPrice * qty).toLocaleString(undefined, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}`;
  };
  // Function: Cleans the string price (e.g., "$12,500"), converts it to a number, multiplies by the cart quantity, and formats it back to a localized currency string.

  const calculateTotal = () => {
    return validCart.reduce((total, item) => {
      const numericPrice = parseFloat(
        (item.price || '0').replace(/[^0-9.-]+/g, '')
      );
      return total + numericPrice * (item.quantity || 1);
    }, 0);
  };
  // Function: Loops through every item in the cart array, calculates the numeric value, and tallies the total checkout price.

  const currentTotalString = calculateTotal().toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const handleCheckoutInitiate = () => {
    if (isLoggedIn) {
      if (savedAddresses.length > 0) {
        setCheckoutStep('shipping');
        setShowNewAddressForm(false);
      } else {
        setCheckoutStep('shipping');
        setShowNewAddressForm(true);
      }
    } else {
      setCheckoutStep('login');
    }
    setShowCheckoutModal(true);
  };
  // Function: Begins the checkout process modal. If the user is already logged in and has a saved address, it jumps straight to the address confirmation step. Otherwise, it triggers the login step or prompts for a new address.

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError('');

    try {
      const response = await fetch('https://apis.ccbp.in/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loginUsername,
          password: loginPassword,
        }),
      });
      const data = await response.json();

      if (response.ok) {
        login();
        if (savedAddresses.length > 0) setShowNewAddressForm(false);
        else setShowNewAddressForm(true);
        setCheckoutStep('shipping');
      } else {
        setLoginError(data.error_msg || 'Invalid credentials');
      }
    } catch (error) {
      if (loginUsername === 'rahul' && loginPassword === 'rahul@2021') {
        login();
        if (savedAddresses.length > 0) setShowNewAddressForm(false);
        else setShowNewAddressForm(true);
        setCheckoutStep('shipping');
      } else {
        setLoginError('Network error. (Test Hint: rahul / rahul@2021)');
      }
    } finally {
      setIsLoggingIn(false);
    }
  };
  // Function: Submits credentials to the backend API. On success, it calls the global login() function and advances the modal step to 'shipping'. Includes the fallback bypass for the test account if the network fails.

  const handleShippingSubmit = (e) => {
    if (e) e.preventDefault();
    setCheckoutStep('payment');
  };
  // Function: Advances the checkout modal from the shipping details phase to the payment phase.

  const handleUseSavedAddress = (addr) => {
    setShippingDetails({
      name: addr.name,
      address: addr.line1,
      city: addr.city,
      zip: addr.zip,
    });
    setCheckoutStep('payment');
  };
  // Function: Pre-fills the shipping details state using the user's 
  //saved address from the global Context, then advances to payment.

  const processFinalOrder = () => {
    setFinalPaidAmount(currentTotalString);
    placeOrder(currentTotalString);
    setCheckoutStep('success');
  };
  // Function: Finalizes the transaction by pushing the order to the global context
  // (which subsequently clears the cart) and transitions the modal to the 'success' view.

  const handlePaymentSubmit = (e) => {
    e.preventDefault();

    if (paymentMethod === 'upi') {
      setUpiState('requesting');
      setTimeout(() => {
        setUpiState('sent');
      }, 5000);
      return;
    }

    if (paymentMethod === 'scanner') {
      alert('Please open your UPI app and scan the QR code to proceed.');
      return;
    }

    processFinalOrder();
  };
  // Function: Evaluates the chosen payment method upon submission. 
  //For UPI, it simulates a 1.5s network delay. 
  //For cards, it instantly processes the final order via `processFinalOrder`.

  const handleSendInvoice = () => {
    const cleanTargetNumber = whatsappNumber.replace(/[^0-9+]/g, '');

    if (cleanTargetNumber.length < 10) {
      alert('Please enter a valid phone number.');
      return;
    }

    setInvoiceStatus('sending');
    const whatsappWindow = window.open('', '_blank');

    const invoiceText = `*NXT LUXURY WATCHES - DIGITAL INVOICE*%0A%0A*Client Name:* ${shippingDetails.name}%0A*Shipping Destination:* ${shippingDetails.city}, ${shippingDetails.zip}%0A*Total Paid:* $${finalPaidAmount}%0A*Status:* Payment Confirmed%0A%0AThank you for your premium purchase.`;

    setTimeout(() => {
      setInvoiceStatus('sent');
      if (whatsappWindow) {
        whatsappWindow.location.href = `https://wa.me/${cleanTargetNumber}?text=${invoiceText}`;
      } else {
        window.location.href = `https://wa.me/${cleanTargetNumber}?text=${invoiceText}`;
      }
    }, 2000);
  };
  // Redirect: Simulates generating an invoice. Opens a blank tab immediately to bypass browser popup blockers,
  // waits 2 seconds for UI aesthetic loading, then redirects that new tab to the official WhatsApp API link with pre-filled invoice text.

  const handleWhatsAppContact = () => {
    const phoneNumber = '917569926990';
    const message = encodeURIComponent(
      `Hello! I need some assistance with my NXT Watches order. My total is $${currentTotalString}.`
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };
  // Redirect: Opens a new browser tab navigating to WhatsApp to allow the user to message the concierge directly,
  // passing their cart total in the pre-filled message.

  if (validCart.length === 0 && checkoutStep !== 'success') {
    return (
      <div className={styles.emptyContainer}>
        <h2 className={styles.emptyTitle}>YOUR BAG IS EMPTY</h2>
        <p className={styles.emptyText}>
          Discover our exclusive collections to start shopping.
        </p>
      </div>
    );
  }

  const totalItems = validCart.reduce(
    (acc, item) => acc + (item.quantity || 1),
    0
  );

  return (
    <>
      <div className={styles.container}>
        <div className={styles.titleArea}>
          <h2 className={styles.subtitle}>
            Bag{' '}
            <span className={styles.brandNameText}>({totalItems} Items)</span>
          </h2>
          <h1 className={styles.pageTitle}>Cart</h1>
        </div>

        <div className={styles.cartContent}>
          <div className={styles.itemsGrid}>
            {validCart.map((item, index) => (
              <div key={item.ref || index} className={styles.card}>
                <div className={styles.imageWrapper}>
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className={styles.priceOverlay}>
                    {formatItemPrice(item.price, item.quantity || 1)}
                  </div>
                </div>
                <div className={styles.cardContent}>
                  <div className={styles.brandPill}>{item.brand}</div>
                  <div className={styles.refNumber}>REF. {item.ref}</div>
                  <div className={styles.collectionName}>{item.name}</div>
                  <div className={styles.material}>{item.material}</div>
                </div>
                <div className={styles.hoverActions}>
                  <div className={styles.qtyBox}>
                    <button
                      onClick={() => updateQuantity(item.ref, -1)}
                      disabled={(item.quantity || 1) <= 1}
                    >
                      <Minus size={14} />
                    </button>
                    <span className={styles.qtyNum}>{item.quantity || 1}</span>
                    <button onClick={() => updateQuantity(item.ref, 1)}>
                      <Plus size={14} />
                    </button>
                  </div>
                  <button
                    className={styles.removeBtn}
                    onClick={() => removeFromCart(item.ref)}
                  >
                    <Trash2 size={14} /> REMOVE
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.summaryCard}>
            <h2>ORDER SUMMARY</h2>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>${currentTotalString}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span>Complimentary</span>
            </div>
            <div className={styles.totalRow}>
              <span>Total</span>
              <span>${currentTotalString}</span>
            </div>
            <button
              className={styles.checkoutBtn}
              onClick={handleCheckoutInitiate}
            >
              PROCEED TO PAY
            </button>
            <button
              className={styles.whatsappBtn}
              onClick={handleWhatsAppContact}
            >
              <MessageCircle size={18} /> ORDER VIA WHATSAPP
            </button>
          </div>
        </div>
      </div>

      {showCheckoutModal && (
        <div
          className={styles.modalOverlay}
          onClick={() => setShowCheckoutModal(false)}
        >
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <h3 className={styles.premiumModalTitle}>
                {checkoutStep === 'login' && 'Login Required'}
                {checkoutStep === 'shipping' && 'Shipping Details'}
                {checkoutStep === 'payment' && 'Secure Checkout'}
                {checkoutStep === 'success' && 'Order Confirmed'}
              </h3>
              {checkoutStep !== 'success' && (
                <button
                  className={styles.closeModalBtn}
                  onClick={() => setShowCheckoutModal(false)}
                >
                  <X size={20} />
                </button>
              )}
            </div>

            {/* STEP 1: LOGIN */}
            {checkoutStep === 'login' && (
              <>
                <p className={styles.loginHelperText}>
                  Please sign in to your NXT account to process your payment.
                </p>
                {loginError && (
                  <div className={styles.errorMessage}>{loginError}</div>
                )}
                <form
                  onSubmit={handleLoginSubmit}
                  className={styles.paymentForm}
                >
                  <div className={styles.formGroup}>
                    <input
                      type="text"
                      placeholder="Username"
                      required
                      className={styles.inputField}
                      value={loginUsername}
                      onChange={(e) => setLoginUsername(e.target.value)}
                    />
                    <input
                      type="password"
                      placeholder="Password"
                      required
                      className={styles.inputField}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                    />
                  </div>
                  <button
                    type="submit"
                    className={styles.payNowBtn}
                    disabled={isLoggingIn}
                  >
                    {isLoggingIn
                      ? 'SECURE LOG IN...'
                      : 'SECURE LOG IN & CONTINUE'}
                  </button>
                </form>
              </>
            )}

            {/* STEP 2: SHIPPING */}
            {checkoutStep === 'shipping' && (
              <>
                {!showNewAddressForm && savedAddresses.length > 0 ? (
                  <div className={styles.savedAddressView}>
                    <p className={styles.checkoutHelper}>
                      Deliver to saved address
                    </p>
                    <div className={styles.addressSummaryCard}>
                      <MapPin
                        size={24}
                        color="#ff3366"
                        className={styles.addrIcon}
                      />
                      <div className={styles.addrDetails}>
                        <p className={styles.addrName}>
                          {savedAddresses[0].name}
                        </p>
                        <p className={styles.addrLine}>
                          {savedAddresses[0].line1}
                        </p>
                        <p className={styles.addrLine}>
                          {savedAddresses[0].city}, {savedAddresses[0].state}{' '}
                          {savedAddresses[0].zip}
                        </p>
                      </div>
                    </div>
                    <button
                      className={styles.payNowBtn}
                      onClick={() => handleUseSavedAddress(savedAddresses[0])}
                    >
                      USE SAVED ADDRESS
                    </button>
                    <button
                      className={styles.changeAddressBtn}
                      onClick={() => setShowNewAddressForm(true)}
                    >
                      <Edit3 size={16} /> NEW ADDRESS
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleShippingSubmit}
                    className={styles.paymentForm}
                  >
                    <div className={styles.formGroup}>
                      <input
                        type="text"
                        placeholder="Full Name"
                        required
                        className={styles.inputField}
                        value={shippingDetails.name}
                        onChange={(e) =>
                          setShippingDetails({
                            ...shippingDetails,
                            name: e.target.value,
                          })
                        }
                      />
                      <input
                        type="text"
                        placeholder="Street Address"
                        required
                        className={styles.inputField}
                        value={shippingDetails.address}
                        onChange={(e) =>
                          setShippingDetails({
                            ...shippingDetails,
                            address: e.target.value,
                          })
                        }
                      />
                      <div className={styles.rowInputs}>
                        <input
                          type="text"
                          placeholder="City"
                          required
                          className={styles.inputField}
                          value={shippingDetails.city}
                          onChange={(e) =>
                            setShippingDetails({
                              ...shippingDetails,
                              city: e.target.value,
                            })
                          }
                        />
                        <input
                          type="text"
                          placeholder="ZIP Code"
                          required
                          className={styles.inputField}
                          value={shippingDetails.zip}
                          onChange={(e) =>
                            setShippingDetails({
                              ...shippingDetails,
                              zip: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>
                    <button type="submit" className={styles.payNowBtn}>
                      CONTINUE TO PAYMENT
                    </button>
                  </form>
                )}
              </>
            )}

            {/* STEP 3: PAYMENT */}
            {checkoutStep === 'payment' && (
              <>
                <div className={styles.paymentAmount}>
                  Amount to Pay: <span>${currentTotalString}</span>
                </div>
                <div className={styles.paymentTabs}>
                  <button
                    className={`${styles.tabBtn} ${
                      paymentMethod === 'card' ? styles.activeTab : ''
                    }`}
                    onClick={() => setPaymentMethod('card')}
                  >
                    <CreditCard size={18} /> Card
                  </button>
                  <button
                    className={`${styles.tabBtn} ${
                      paymentMethod === 'scanner' ? styles.activeTab : ''
                    }`}
                    onClick={() => setPaymentMethod('scanner')}
                  >
                    <QrCode size={18} /> Scanner
                  </button>
                  <button
                    className={`${styles.tabBtn} ${
                      paymentMethod === 'upi' ? styles.activeTab : ''
                    }`}
                    onClick={() => {
                      setPaymentMethod('upi');
                      setUpiState('idle');
                    }}
                  >
                    <Smartphone size={18} /> UPI
                  </button>
                </div>

                <form
                  onSubmit={handlePaymentSubmit}
                  className={styles.paymentForm}
                >
                  {paymentMethod === 'card' && (
                    <div className={styles.formGroup}>
                      <input
                        type="text"
                        placeholder="Card Number"
                        maxLength="16"
                        required
                        className={styles.inputField}
                      />
                      <div className={styles.rowInputs}>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          maxLength="5"
                          required
                          className={styles.inputField}
                        />
                        <input
                          type="password"
                          placeholder="CVV"
                          maxLength="3"
                          required
                          className={styles.inputField}
                        />
                      </div>
                      <button type="submit" className={styles.payNowBtn}>
                        AUTHORIZE PAYMENT
                      </button>
                    </div>
                  )}

                  {paymentMethod === 'scanner' && (
                    <div className={styles.scannerWrapper}>
                      <p>Scan & Pay Using Any UPI App</p>
                      <div className={styles.mockQrCode}>
                        <img
                          src="https://i.postimg.cc/hfZ1WWZw/image.png"
                          alt="PhonePe QR Code"
                          className={styles.qrImage}
                        />
                      </div>
                      <button
                        type="button"
                        className={styles.payNowBtn}
                        onClick={processFinalOrder}
                      >
                        CONFIRM SECURE PAYMENT
                      </button>
                    </div>
                  )}

                  {paymentMethod === 'upi' && (
                    <div className={styles.formGroup}>
                      <p className={styles.upiHelper}>
                        Enter your Virtual Payment Address (VPA)
                      </p>
                      <input
                        type="text"
                        placeholder="example@ybl"
                        required
                        className={styles.inputField}
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        disabled={upiState !== 'idle'}
                      />

                      {upiState === 'idle' && (
                        <button type="submit" className={styles.payNowBtn}>
                          SEND PAYMENT REQUEST
                        </button>
                      )}

                      {upiState === 'requesting' && (
                        <button
                          type="button"
                          disabled
                          className={styles.payNowBtn}
                          style={{ background: '#6b7280' }}
                        >
                          <Loader2 size={18} className={styles.spinIcon} />{' '}
                          Requesting...
                        </button>
                      )}

                      {upiState === 'sent' && (
                        <div className={styles.upiSuccessBox}>
                          <CheckCircle size={24} color="#25D366" />
                          <p>
                            Request sent! Please open your UPI app to approve
                            the payment of ${currentTotalString}.
                          </p>
                          <button
                            type="button"
                            className={styles.payNowBtn}
                            onClick={processFinalOrder}
                            style={{ marginTop: '10px' }}
                          >
                            SIMULATE APP APPROVAL
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </form>
              </>
            )}

            {/* STEP 4: SUCCESS & INVOICE */}
            {checkoutStep === 'success' && (
              <div className={styles.successStepView}>
                <CheckCircle
                  size={50}
                  color="#25D366"
                  style={{ marginBottom: '1rem' }}
                />
                <p className={styles.successMessageText}>
                  Order Successfully Placed.
                </p>

                <div className={styles.invoiceSummaryBox}>
                  <p>
                    <strong>Customer:</strong> {shippingDetails.name}
                  </p>
                  <p>
                    <strong>Location:</strong> {shippingDetails.city}
                  </p>
                  <p>
                    <strong>Total Paid:</strong> ${finalPaidAmount}
                  </p>
                </div>

                {invoiceStatus === 'idle' && (
                  <div className={styles.whatsappInvoiceBox}>
                    <p className={styles.whatsappPrompt}>
                      Enter phone number to receive digital invoice:
                    </p>
                    <input
                      type="tel"
                      placeholder="+91..."
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      className={styles.inputField}
                      style={{ fontSize: '1.1rem', letterSpacing: '1px' }}
                    />
                    <button
                      className={styles.whatsappInvoiceBtn}
                      onClick={handleSendInvoice}
                    >
                      <MessageCircle size={18} /> GENERATE & SEND INVOICE
                    </button>
                  </div>
                )}

                {invoiceStatus === 'sending' && (
                  <div
                    className={styles.whatsappInvoiceBox}
                    style={{ alignItems: 'center', padding: '1rem 0' }}
                  >
                    <Loader2
                      size={30}
                      color="#25D366"
                      className={styles.spinIcon}
                    />
                    <p style={{ color: '#a0a0b5', marginTop: '10px' }}>
                      Formatting secure invoice...
                    </p>
                  </div>
                )}

                {invoiceStatus === 'sent' && (
                  <div className={styles.invoiceSentSuccess}>
                    <CheckCircle size={20} color="#25D366" />
                    <p style={{ fontWeight: 'bold', marginBottom: '8px' }}>
                      Invoice Dispatched to WhatsApp
                    </p>
                    <div
                      style={{
                        fontSize: '0.85rem',
                        color: '#a0a0b5',
                        lineHeight: '1.6',
                      }}
                    >
                      <span>
                        <strong>From Boutique:</strong> +91 7569926990
                      </span>
                      <br />
                      <span>
                        <strong>To Client:</strong> {whatsappNumber}
                      </span>
                    </div>
                  </div>
                )}

                <button
                  className={styles.textBtn}
                  onClick={() => {
                    setShowCheckoutModal(false);
                    setCheckoutStep('login');
                    setInvoiceStatus('idle');
                    setWhatsappNumber('+91');
                  }}
                >
                  Return to Boutique
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
export default Cart;