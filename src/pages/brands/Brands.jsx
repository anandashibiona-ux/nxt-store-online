import { useNavigate } from 'react-router-dom';
import styles from './Brands.module.css';

const brandData = [
  /* THE HOLY TRINITY */
  {
    name: 'Patek Philippe',
    location: 'Geneva, Switzerland',
    est: '1839',
    description:
      'Considered the pinnacle of haute horlogerie, renowned for the Nautilus, Grand Complications, and an unmatched legacy of independent watchmaking.',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/430986-51892',
  },
  {
    name: 'Audemars Piguet',
    location: 'Le Brassus, Switzerland',
    est: '1875',
    description:
      'The visionary creators of the iconic Royal Oak, famously blending radical avant-garde design with traditional high-complication mastery.',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202285-51892',
  },
  {
    name: 'Vacheron Constantin',
    location: 'Geneva, Switzerland',
    est: '1755',
    description:
      'The oldest continuously operating watch manufacturer in the world, embodying the absolute finest in elegant, classical Swiss watchmaking.',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202297-51892',
  },

  /* THE INDUSTRY TITANS */
  {
    name: 'Rolex',
    location: 'Geneva, Switzerland',
    est: '1905',
    description:
      'A symbol of excellence, performance, and prestige. Synonymous with unparalleled precision and the creator of the first waterproof wristwatch.',
    image:
      'https://media.rolex.com/image/upload/q_auto/f_auto/c_limit,w_1920/v1773398304/rolexcom/094398bf1f99/watches/hub/new-watches-2026-the-yacht-master-ii-m126680-0001-hub',
  },
  {
    name: 'Omega',
    location: 'Bienne, Switzerland',
    est: '1848',
    description:
      'Mastering the elements since 1848, from the ocean depths with the Seamaster to the surface of the moon with the legendary Speedmaster.',
    image:
      'https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-planet-ocean-600m-co-axial-master-chronometer-42-mm-21730422101003-aa3c0e.png?w=420',
  },
  {
    name: 'A. Lange & Söhne',
    location: 'Glashütte, Germany',
    est: '1845',
    description:
      'The pinnacle of German watchmaking, characterized by innovative mechanics, asymmetric dials, and flawlessly hand-engraved balance cocks.',
    image:
      'https://img.alange-soehne.com/product-tile-xl-5/o-dpr-2/149cf0966b5a87777bfb33e05b1693d85d10a5da.jpg',
  },

  /* LUXURY & AVIATION PIONEERS */
  {
    name: 'Cartier',
    location: 'Paris, France',
    est: '1847',
    description:
      "The 'Jeweler of Kings' and creator of the first men's wristwatch, the Santos. Masters of shaped cases and timeless, elegant design.",
    image:
      'https://www.cartier.com/dw/image/v2/BGTJ_PRD/on/demandware.static/-/Sites-cartier-master/default/dwf355b0ce/images/large/9d755bfb745a598785feb361c9b97e44.png?sw=350&sh=350&sm=fit&sfrm=png',
  },
  {
    name: 'IWC Schaffhausen',
    location: 'Schaffhausen, Switzerland',
    est: '1868',
    description:
      "Renowned for their robust engineering, legendary pilot's watches, and the ingenious perpetual calendar mechanisms crafted by Kurt Klaus.",
    image:
      'https://cdn1.ethoswatches.com/media/catalog/product/cache/6e5de5bc3d185d8179cdc7258143f41a/i/w/iwc-ingenieur-iw324907-large.jpg',
  },
  {
    name: 'Zenith',
    location: 'Le Locle, Switzerland',
    est: '1865',
    description:
      "The historic creators of the El Primero, the world's first integrated automatic chronograph movement, beating at an incredible high frequency.",
    image:
      'https://images.zenith-watches.com/asset/187b2e97-759b-4cdc-b1eb-0c48682d65a4/Digital-RGB/1-SOLDAT-2_CHRONOMASTER-Sport_18-3130-3600-01-R951_4x5.png?im=Resize=(400,571),aspect=fill;Crop=(0,0,400,571),gravity=Center',
  },

  /* HOROLOGICAL MASTERS */
  {
    name: 'Jaeger-LeCoultre',
    location: 'Le Sentier, Switzerland',
    est: '1833',
    description:
      "Known as 'The Watchmaker of Watchmakers', having produced over 1,200 unique calibers and creating the iconic, reversible Reverso.",
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/430986-51892',
  },
  {
    name: 'Blancpain',
    location: 'Villeret, Switzerland',
    est: '1735',
    description:
      'The oldest registered watchmaking brand in the world, famous for creating the modern dive watch blueprint with the legendary Fifty Fathoms.',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202285-51892',
  },
  {
    name: 'Breguet',
    location: 'Paris, France',
    est: '1775',
    description:
      'Founded by Abraham-Louis Breguet, the inventor of the tourbillon. Their timepieces are defined by coin-edge cases and guilloché dials.',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202297-51892',
  },

  /* MODERN HERITAGE & INNOVATION */
  {
    name: 'Girard-Perregaux',
    location: 'La Chaux-de-Fonds, Switzerland',
    est: '1791',
    description:
      'Famous for their iconic Tourbillon with Three Gold Bridges and the beautifully integrated Laureato sports watch collection.',
    image:
      'https://media.rolex.com/image/upload/q_auto/f_auto/c_limit,w_1920/v1773398304/rolexcom/094398bf1f99/watches/hub/new-watches-2026-the-yacht-master-ii-m126680-0001-hub',
  },
  {
    name: 'Breitling',
    location: 'Saint-Imier, Switzerland',
    est: '1884',
    description:
      'The undeniable master of modern aviation chronographs, specifically renowned for the incredibly capable and iconic Navitimer collection.',
    image:
      'https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-planet-ocean-600m-co-axial-master-chronometer-42-mm-21730422101003-aa3c0e.png?w=420',
  },
  {
    name: 'Grand Seiko',
    location: 'Iwate & Shiojiri, Japan',
    est: '1960',
    description:
      'The absolute pinnacle of Japanese horology, celebrated for the revolutionary Spring Drive movement and nature-inspired dial textures.',
    image:
      'https://img.alange-soehne.com/product-tile-xl-5/o-dpr-2/149cf0966b5a87777bfb33e05b1693d85d10a5da.jpg',
  },
];

const Brands = () => {
  const navigate = useNavigate();

  const handleExplore = (brandName) => {
    navigate('/collections', { state: { selectedBrand: brandName } });
  };
  // Function & Redirect: Triggered when "Explore Collection" is clicked. It routes the user to the '/collections' page, passing the specific brand's name inside the router state. The Collections page will use this to automatically filter its catalog.

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>
          Our <span className={styles.highlight}>Heritage</span> Brands
        </h1>
        <p className={styles.subtitle}>
          Curating the 15 finest luxury watchmakers in the world.
        </p>
      </div>

      <div className={styles.grid}>
        {brandData.map((brand, index) => (
          <div key={index} className={styles.card}>
            {/* LOW-LIGHT TO LIFE IMAGE WRAPPER */}
            <div className={styles.imageWrapper}>
              <img
                src={brand.image}
                alt={brand.name}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className={styles.cardContent}>
              <div className={styles.brandLabel}>
                {/* THIS TEXT GLOWS ON HOVER */}
                <h2 className={styles.brandName}>{brand.name}</h2>
                <span className={styles.estDate}>EST. {brand.est}</span>
              </div>

              <div className={styles.locationLabel}>{brand.location}</div>

              <p className={styles.materialDescription}>{brand.description}</p>

              <button
                className={styles.exploreBtn}
                onClick={() => handleExplore(brand.name)}
              >
                {/* Redirect: Attaches the handleExplore redirect function to this button pass the specific brand's name */}
                Explore Collection
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Brands;