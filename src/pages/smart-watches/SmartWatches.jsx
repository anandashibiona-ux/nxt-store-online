import { ShoppingBag, Heart } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import styles from './SmartWatches.module.css';

const smartWatchData = [
  {
    ref: 'SERIES-10-HERMES',
    name: 'Apple Watch Hermès Series 10',
    brand: 'Hermès',
    material: 'Silver Stainless Steel & Kilim Rubber',
    price: '$1,250',
    isNew: true,
    image:
      'https://www.apple.com/v/apple-watch-hermes/ak/images/overview/shop_u3__fbhx24kak262_large_2x.jpg',
  },
  {
    ref: 'HORIZON-LT-UP',
    name: 'Tambour Horizon Light Up',
    brand: 'Louis Vuitton',
    material: 'Curved Sapphire & Sandblasted Steel',
    price: '$3,450',
    isNew: true,
    image:
      'https://images.openai.com/thumbnails/url/SD4LpXicu9mYUVJSUGylr5-al1xUWVCSmqJbkpRnpJdeXJJYkpmsl5yfq1-ckV9QkJmXbl9oC5SzcvRLsXRPDsr2LA5LMzIL9y23sMytqLQwSCyOCE6LCvapDNLNDPbyTjcJNSjzT6kyzTApzgrJTXIM9_dP9IjIcgtwzsqMcHNPKo3Qda1ydgQAeF8udA',
  },
  {
    ref: 'MARQ-CAPT-GEN2',
    name: 'MARQ Captain (Gen 2)',
    brand: 'Garmin Luxury',
    material: 'Grade-5 Titanium & Ceramic Bezel',
    price: '$2,300',
    isNew: true,
    image:
      'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRRxQ7q-YAW5g3q5RCDWpJcDIJGwFaIUxdhUvSO0gXRm2lbdjB8-dipwbanXVUy747IfjnkjtkdNAZqOVoI5q16cLX6BLpDc9OU0uKRUsgZPEhscOfJNPZkgum_gOvngYWQFK55b8c&usqp=CAc',
  },
  {
    ref: 'SBR8010.BC6608',
    name: 'Connected Calibre E4',
    brand: 'TAG Heuer',
    material: 'Hand-Polished Steel & Ceramic',
    price: '$2,550',
    isNew: true,
    image:
      'https://images.openai.com/thumbnails/url/OYw0V3icDcndCoIwGADQJ8oFhZUQMW8KK80mhVcyv9k2lvsP8rLH7G3q3J7vR8RoQ4bQoMFPNg5sFns9T3iINEpIwIwoCGOt1Hzntv_LcMk2eyCNX8J7Sh_uSiu17plRLZDjIa3uF47zlLZwHkt5E7X1unGi4N1L19hxCgU_0XzhVk8ijVE_ot4v_w',
  },
  {
    ref: 'BIG-BANG-GEN3',
    name: 'Big Bang e Gen 3 Magic',
    brand: 'Hublot',
    material: 'Microblasted Black Ceramic',
    price: '$5,400',
    isNew: true,
    image:
      'https://images.openai.com/thumbnails/url/GvB6q3icu9mUUVJSUGylr5-al1xUWVCSmqJbkpRnpJdeXJJYkpmsl5yfq1-ckV9QkJmXbl9oC5SzcvRLsXRPDikoKwoqrnQsj3RKM_ZyLCwNjaioDPdKDnF3L_EOCc1ySjGKMC30LSlxz7Qoc8o3SPWNcHYty_ExNTUqNfcyDs6Ir3T2CrNMNYwHANEwLwo',
  },
  {
    ref: 'GT-6-PRO',
    name: 'Huawei Watch GT 6 Pro',
    brand: 'Huawei',
    material: 'Titanium & Saphire',
    price: '$850',
    isNew: true,
    image:
      'https://images.openai.com/thumbnails/url/iETXenicu1mSUVJSUGylr5-al1xUWVCSmqJbkpRnrJdeXJJYkpmsl5yfq1-ckV9QkJmXbl9oC5SzcvRLsXRPDo4sqIr0TQ0Mz4nP9DYpC3c2M_ZxS05KDbJ0Lg7NdA-xKC8qcirXjczOKIiPDHDLqgzJyXMrT49wc0p0BABAyCrS',
  },
  {
    ref: 'SUMMIT-3',
    name: 'Summit 3 Smart Watch',
    brand: 'Montblanc',
    material: 'Hand-crafted Steel',
    price: '$1,290',
    isNew: false,
    image:
      'https://images.openai.com/thumbnails/url/JszMgnicDcndCoIwGADQJ1Jj4mBCxC5sIfiDBVF3ucmmtR_bp6V3PWZvU-f2fD8KwPk0ijrDn4uDTgTQmjiUHm7Q85BbHXllneuN3I3b_6W0FITx0waV1yRrx5zQhmK9lG80B5fVzsP6AntI1B7hKiMBw4N7FGwq6CTFHZq8TmKovNb1mauj5z9fLy6u',
  },
];

const comparisonData = [
  {
    target: 'Fashion Icons',
    build: 'Monogram Sapphire',
    battery: '1 Day',
    fitness: 'Basic',
    smart: 'LV Custom OS',
    ecosystem: 'LV Connect',
    price: 'Ultra-Premium',
  },
  {
    target: 'Horology Enthusiasts',
    build: 'Hand-Finished Steel',
    battery: '1 Full Day+',
    fitness: 'Luxury Sport',
    smart: 'Wear OS Custom',
    ecosystem: 'TAG Wellness',
    price: 'High-End',
  },
  {
    target: 'Elite Athletes',
    build: 'Grade-5 Titanium',
    battery: '16 Days',
    fitness: 'Professional Grade',
    smart: 'Advanced Tool',
    ecosystem: 'Garmin Marine',
    price: 'Tool Watch',
  },
  {
    target: 'Ecosystem Power Users',
    build: 'Stainless Steel',
    battery: '1-2 Days',
    fitness: 'Advanced',
    smart: 'Best-in-class',
    ecosystem: 'Apple/Hermès',
    price: 'Premium',
  },
];

const SmartWatches = () => {
  const { addToCart, toggleFavorite, favorites } = useShop();

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {smartWatchData.map((watch, index) => (
          <div key={index} className={styles.card}>
            {watch.isNew && <div className={styles.verticalYear}>NEW</div>}

            <div className={styles.quickActions}>
              <button
                className={`${styles.actionBtn} ${
                  favorites.find((f) => f.ref === watch.ref)
                    ? styles.activeHeart
                    : ''
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(watch);
                  // Function: Toggles this specific smartwatch into or out of the user's wishlist via Context.
                }}
              >
                <Heart
                  size={16}
                  fill={
                    favorites.find((f) => f.ref === watch.ref)
                      ? '#FF3366'
                      : 'none'
                  }
                />
              </button>
              <button
                className={styles.actionBtn}
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(watch);
                  // Function: Adds the selected smartwatch directly into the global shopping cart state.
                }}
              >
                <ShoppingBag size={16} />
              </button>
            </div>

            <div className={styles.imageWrapper}>
              <img
                src={watch.image}
                alt={watch.name}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className={styles.priceOverlay}>{watch.price}</div>
            </div>

            <div className={styles.refNumber}>
              {watch.brand} — {watch.ref}
            </div>
            <div className={styles.collectionName}>{watch.name}</div>
            <div className={styles.material}>{watch.material}</div>
          </div>
        ))}
      </div>

      <div className={styles.comparisonSection}>
        <h2>Technical Specification</h2>
        <div className={styles.tableWrapper}>
          <table className={styles.comparisonTable}>
            <thead>
              <tr>
                <th>Segment</th>
                <th>Materials</th>
                <th>Endurance</th>
                <th>Health/Sport</th>
                <th>Experience</th>
                <th>Connectivity</th>
                <th>Tier</th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, index) => (
                <tr key={index}>
                  <td>{row.target}</td>
                  <td>{row.build}</td>
                  <td>{row.battery}</td>
                  <td>{row.fitness}</td>
                  <td>{row.smart}</td>
                  <td>{row.ecosystem}</td>
                  <td>{row.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SmartWatches;