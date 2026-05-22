import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './FAQ.module.css';

const faqData = [
  {
    question:
      'Are all timepieces guaranteed authentic and covered by warranty?',
    answer:
      'Absolutely. Every timepiece we offer is 100% authentic, rigorously inspected by our certified horologists. All watches are delivered with their original presentation box, certificate of authenticity, and a comprehensive multi-year international manufacturer’s warranty.',
  },
  {
    question: 'How is my timepiece shipped, and is it insured during transit?',
    answer:
      'We provide complimentary, fully insured priority shipping globally via specialized secure couriers (such as Brinks or specialized FedEx services). Your acquisition is fully covered against loss or damage until it is safely signed for at your designated destination.',
  },
  {
    question: 'What is your return and exchange policy for luxury watches?',
    answer:
      'We offer a 14-day return and exchange window. To qualify, the timepiece must remain strictly unworn, in its pristine, original condition, with all factory seals, protective stickers, and tags completely intact. Refunds are processed upon a rigorous condition inspection by our master watchmakers.',
  },
  {
    question: 'What payment methods are accepted for high-value acquisitions?',
    answer:
      'For your security and discretion, we accept direct bank wire transfers, major premium credit cards (American Express, Visa Infinite), and secure cryptocurrency transactions through our regulated escrow partners for high-value acquisitions.',
  },
  {
    question: 'Can you source a specific rare or limited-edition reference?',
    answer:
      'Yes. Our global network of authorized dealers, auction houses, and private collectors allows us to source highly sought-after, limited-production, and vintage references. Please contact our private concierge team to submit a bespoke sourcing request.',
  },
  {
    question: 'Do you offer post-purchase servicing and maintenance?',
    answer:
      'Certainly. We facilitate authorized servicing for all heritage maisons we carry. Our certified horologists handle everything from routine movement regulation and water-resistance testing to complete overhauls using only original manufacturer components.',
  },
  {
    question: 'Is it possible to arrange a private viewing before purchasing?',
    answer:
      'Yes, we offer private, appointment-only viewings at our flagship boutiques. Please arrange a consultation with one of our horological advisors to schedule a private presentation of your desired reference in a secure, discreet environment.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={styles.faqContainer}>
      <div className={styles.header}>
        <h2>
          Client Care & <span className={styles.highlight}>FAQ</span>
        </h2>
        <p>
          Everything you need to know about our services, shipping, and
          guarantees.
        </p>
      </div>

      <div className={styles.accordion}>
        {faqData.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className={`${styles.faqItem} ${isOpen ? styles.open : ''}`}
            >
              <button
                className={styles.faqQuestion}
                onClick={() => toggleFAQ(index)}
                aria-expanded={isOpen}
              >
                {faq.question}
                <ChevronDown
                  size={20}
                  className={`${styles.icon} ${isOpen ? styles.rotated : ''}`}
                />
              </button>

              <div className={styles.faqAnswerWrapper}>
                <div className={styles.faqAnswer}>{faq.answer}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FAQ;
