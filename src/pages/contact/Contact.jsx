import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import styles from './Contact.module.css';

const faqData = [
  {
    question: 'Do you offer international shipping?',
    answer:
      'Yes, we provide complimentary, fully-insured global shipping via our secure logistics partners for all timepiece purchases.',
  },
  {
    question: 'What is the warranty on NXT timepieces?',
    answer:
      'Every NXT watch is backed by a comprehensive 5-year international warranty that covers all manufacturing defects and mechanical intricacies.',
  },
  {
    question: 'How can I verify the authenticity of my watch?',
    answer:
      'Each timepiece is accompanied by a digitally encrypted certificate of authenticity and a unique serial number, which can be verified at any of our global boutiques.',
  },
  {
    question: 'Can I schedule a private viewing?',
    answer:
      "Absolutely. Please select 'Book Private Viewing' in the contact form above, or call our concierge directly to arrange a private appointment with a Client Advisor.",
  },
  {
    question: 'What is your return policy?',
    answer:
      'We accept returns and exchanges within 14 days of delivery, provided the timepiece remains unworn and in its original pristine condition with all protective seals intact.',
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailBody = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0AInquiry Type: ${formData.subject}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
    const mailtoLink = `mailto:anandaeshaboina@hotmail.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${emailBody}`;

    window.open(mailtoLink, '_blank');

    setIsSubmitted(true);
    setFormData({
      name: '',
      email: '',
      subject: 'General Inquiry',
      message: '',
    });
  };
  // Function & Redirect: Prevents default form submission, 
  //formats the input data into a clean email body, and opens the user's default email client (via mailto:) 
  //pre-filled with their inquiry. Finally, it sets the form to a success state.

  const toggleFaq = (index) => setOpenFaq(openFaq === index ? null : index);
  // Function: Handles the accordion logic. If an FAQ is clicked, it opens it. If it is already open, it closes it.

  return (
    <div className={styles.container}>
      <div className={styles.headerArea}>
        <p className={styles.subtitle}>Client Services</p>
        <h1 className={styles.pageTitle}>Contact Us</h1>
      </div>

      <div className={styles.contentGrid}>
        <div className={styles.infoSection}>
          <h2>How can we assist you?</h2>
          <p className={styles.description}>
            Our Client Advisors are available to answer your questions and
            assist you with your luxury timepiece experience.
          </p>
          <div className={styles.contactDetails}>
            <div className={styles.detailBlock}>
              <h3>Phone</h3>
              <p>+91 7569926990</p>
              <span className={styles.hours}>Mon-Sat, 9am - 8pm IST</span>
            </div>
            <div className={styles.detailBlock}>
              <h3>Email</h3>
              <p>anandaeshaboina@hotmail.com</p>
            </div>
            <div className={styles.detailBlock}>
              <h3>Boutique Location</h3>
              <p>
                NXT Institute of Advanced Technologies
                <br />
                Hyderabad, Telangana 500081
              </p>
            </div>
          </div>
        </div>

        <div className={styles.formSection}>
          {isSubmitted ? (
            <div className={styles.successMessage}>
              <h3>Your Correspondence is Prepared</h3>
              <p>
                We are opening your default email application. Please review the
                drafted message and send it to our Client Advisors at NXT, who
                will assist you with the utmost care.
              </p>
              <button
                className={styles.submitBtn}
                onClick={() => setIsSubmitted(false)}
              >
                SEND ANOTHER EMAIL
              </button>
            </div>
          ) : (
            <form className={styles.contactForm} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className={styles.inputField}
                />
              </div>
              <div className={styles.formGroup}>
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className={styles.inputField}
                />
              </div>
              <div className={styles.formGroup}>
                <label>Inquiry Type</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={styles.selectField}
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Order Status">Order Status & Tracking</option>
                  <option value="Product Information">
                    Product Information
                  </option>
                  <option value="Account Recovery / Forgot Password">
                    Account Recovery / Forgot Password
                  </option>
                  <option value="Book Private Viewing">
                    Book Private Viewing
                  </option>
                  <option value="Repairs">Repairs & Servicing</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Message</label>
                <textarea
                  name="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className={styles.inputField}
                ></textarea>
              </div>
              <button type="submit" className={styles.submitBtn}>
                SEND MESSAGE
              </button>
            </form>
          )}
        </div>
      </div>

      <div className={styles.faqSection}>
        <h2 className={styles.faqHeader}>Frequently Asked Questions</h2>
        <div className={styles.faqList}>
          {faqData.map((faq, index) => (
            <div
              key={index}
              className={`${styles.faqItem} ${
                openFaq === index ? styles.faqItemActive : ''
              }`}
            >
              <button
                className={styles.faqQuestion}
                onClick={() => toggleFaq(index)}
              >
                {faq.question}
                {openFaq === index ? (
                  <ChevronUp size={20} color="#ff3366" />
                ) : (
                  <ChevronDown size={20} color="#a0a0b5" />
                )}
              </button>
              <div
                className={`${styles.faqAnswer} ${
                  openFaq === index ? styles.faqAnswerOpen : ''
                }`}
              >
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contact;