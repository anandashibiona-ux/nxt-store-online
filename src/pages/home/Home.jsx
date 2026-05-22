import { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, CreditCard, Monitor } from 'lucide-react';
import styles from './Home.module.css';

const brandsData = [
  {
    name: 'PATEK PHILIPPE',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/257059-51884',
  },
  {
    name: 'AUDEMARS PIGUET',
    image:
      'https://i.pinimg.com/736x/bb/dc/6d/bbdc6dc34c14f4427a5d1fe1475cd453.jpg',
  },
  {
    name: 'ROLEX',
    image:
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi-i1UpEv6rjiHOrCVNhNje-hUKsc7fBO2HtAw7rmYAuULmkqiWCYaLXGjchOVfmK0AwSwiWHtI8zacSSKASq7BD78GMPIdwX4M9EM2iuhPS8DxMCjtcF9-sNrT0vBPvbumd4EvQu6y91o/s3200/Rolex_Crown_Logo.jpg',
  },
  {
    name: 'OMEGA',
    image:
      'https://1000logos.net/wp-content/uploads/2018/10/Omega-logo-768x432.png',
  },
  {
    name: 'CARTIER',
    image:
      'https://www.shutterstock.com/image-photo/nagoyajapan-october-52021cartier-logo-french-600nw-2250739679.jpg',
  },
  {
    name: 'IWC',
    image:
      'https://w7.pngwing.com/pngs/461/407/png-transparent-iwc-schaffhausen-international-watch-company-retail-watch-text-retail-logo-thumbnail.png',
  },
  {
    name: 'A. LANGE & SÖHNE',
    image:
      'https://assets.hautehorlogerie.org/md/abf323ee-4eea-fed8-38d7-86be0b2fe267.png',
  },
  {
    name: 'ZENITH',
    image:
      'https://1000logos.net/wp-content/uploads/2018/11/Zenith-Logo-1-640x262.png',
  },
];

const Home = () => {
  const [mousePos1, setMousePos1] = useState({ x: 0, y: 0 });
  const [isHovered1, setIsHovered1] = useState(false);
  const heroRef1 = useRef(null);
  const [mousePos2, setMousePos2] = useState({ x: 0, y: 0 });
  const [isHovered2, setIsHovered2] = useState(false);
  const heroRef2 = useRef(null);

  const [hasAssembled, setHasAssembled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setHasAssembled(true), 100);
    return () => clearTimeout(timer);
  }, []);
  // Function: Triggers the 3D watch parts assembly CSS animation 100 milliseconds after the page loads.

  const handleMouseMove1 = (e) => {
    if (!heroRef1.current) return;
    const { left, top, width, height } =
      heroRef1.current.getBoundingClientRect();
    setMousePos1({
      x: (e.clientX - left) / width - 0.5,
      y: (e.clientY - top) / height - 0.5,
    });
  };
  // Function: Calculates the mouse cursor's relative position inside the first hero section to dynamically rotate the 3D watch image.

  const handleMouseMove2 = (e) => {
    if (!heroRef2.current) return;
    const { left, top, width, height } =
      heroRef2.current.getBoundingClientRect();
    setMousePos2({
      x: (e.clientX - left) / width - 0.5,
      y: (e.clientY - top) / height - 0.5,
    });
  };
  // Function: Calculates the mouse cursor's relative position inside the second hero section to dynamically rotate the 3D watch image.

  return (
    <div
      className={styles.container}
      style={{ fontFamily: 'var(--font-secondary)' }}
    >
      {/* SECTION 1 */}
      <section
        className={styles.hero}
        ref={heroRef1}
        onMouseMove={handleMouseMove1}
        onMouseLeave={() => {
          setMousePos1({ x: 0, y: 0 });
          setIsHovered1(false);
        }}
      >
        <div className={styles.heroContent}>
          <h2 className={styles.subtitle}>The Art of Horology</h2>
          <h1
            className={styles.title}
            style={{ fontFamily: 'var(--font-primary)' }}
          >
            PUSH PAST YOUR <br />
            <span className="text-gradient">LIMITS</span>
          </h1>
          <p className={styles.description}>
            Curators of the world's most exceptional timepieces.
          </p>
          <div className={styles.ctaGroup}>
            <Link to="/collections" className={styles.primaryBtn}>
              Explore Collection <ArrowRight size={16} />
            </Link>
            {/* Redirect: Routes the user to the main collections gallery page */}
            <Link to="/contact" className={styles.outlineGlowBtn}>
              Private Viewing
            </Link>
            {/* Redirect: Routes the user to the contact form page */}
          </div>
        </div>
        <div
          className={styles.hero3DContainer}
          onMouseEnter={() => setIsHovered1(true)}
        >
          <div className={styles.glowRing}></div>
          <div
            className={`${styles.watchModelWrapper} ${
              hasAssembled ? styles.assembled : ''
            } ${isHovered1 ? styles.exploded : ''}`}
            style={{
              transform: `perspective(1500px) rotateX(${
                mousePos1.y * -30
              }deg) rotateY(${mousePos1.x * 30}deg)`,
            }}
          >
            <img
              src="https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/262948-51887"
              className={`${styles.watchLayer} ${styles.layerBase}`}
            />
            <img
              src="https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/262948-51887"
              className={`${styles.watchLayer} ${styles.layerDial}`}
            />
            <img
              src="https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/262948-51887"
              className={`${styles.watchLayer} ${styles.layerGlass}`}
            />
          </div>
        </div>
      </section>

      {/* SECTION 2 */}
      <section
        className={styles.hero}
        ref={heroRef2}
        onMouseMove={handleMouseMove2}
        onMouseLeave={() => {
          setMousePos2({ x: 0, y: 0 });
          setIsHovered2(false);
        }}
      >
        <div
          className={styles.hero3DContainer}
          onMouseEnter={() => setIsHovered2(true)}
        >
          <div className={styles.glowRing}></div>
          <div
            className={`${styles.watchModelWrapper} ${
              hasAssembled ? styles.assembled : ''
            } ${isHovered2 ? styles.exploded : ''}`}
            style={{
              transform: `perspective(1500px) rotateX(${
                mousePos2.y * -30
              }deg) rotateY(${mousePos2.x * 30}deg)`,
            }}
          >
            <img
              src="https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202308-51887"
              className={`${styles.watchLayer} ${styles.layerBase}`}
            />
            <img
              src="https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202308-51887"
              className={`${styles.watchLayer} ${styles.layerDial}`}
            />
            <img
              src="https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202308-51887"
              className={`${styles.watchLayer} ${styles.layerGlass}`}
            />
          </div>
        </div>
        <div className={styles.heroContent}>
          <h2 className={styles.subtitle}>Art of Time</h2>
          <h1
            className={styles.title}
            style={{ fontFamily: 'var(--font-primary)' }}
          >
            BEYOND <br />
            <span className="text-gradient">TIME</span>
          </h1>
          <p className={styles.description}>
            Experience the pinnacle of mechanical mastery.
          </p>
          <div className={styles.ctaGroup}>
            <Link to="/collections" className={styles.primaryBtn}>
              Explore Collection <ArrowRight size={16} />
            </Link>
            {/* Redirect: Routes the user to the collections gallery page */}
            <Link to="/contact" className={styles.outlineGlowBtn}>
              Private Viewing
            </Link>
            {/* Redirect: Routes the user to the contact form page */}
          </div>
        </div>
      </section>

      {/* BRANDS STRIP */}
      <section className={styles.brandsStrip}>
        <div className={styles.scrollingWrapper}>
          {[...brandsData, ...brandsData].map((brand, index) => (
            <div
              key={index}
              className={styles.brandLogoItem}
              onClick={() => navigate('/brands')}
            >
              {/* Redirect: Triggers navigate hook to route user to the Brands page when they click on any logo in the scrolling marquee */}
              {brand.image && (
                <img
                  src={brand.image}
                  alt={brand.name}
                  className={styles.brandInlineLogo}
                />
              )}
              <span className={styles.brandNameText}>{brand.name}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;