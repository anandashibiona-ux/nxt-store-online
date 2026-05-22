import { useShop } from '../../context/ShopContext';
import { ShoppingBag, Trash2, Check } from 'lucide-react';
import styles from './Favorites.module.css';

const Favorites = () => {
  const { favorites, toggleFavorite, addToCart, cart } = useShop();

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {favorites.length > 0 ? (
          favorites.map((watch, index) => {
            const isInCart = cart.some(
              (cartItem) => cartItem.ref === watch.ref
            );
            return (
              <div key={index} className={styles.card}>
                <div className={styles.imageWrapper}>
                  <img
                    src={watch.image}
                    alt={watch.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className={styles.cardContent}>
                  <div className={styles.brandLabel}>
                    {watch.brand || 'Heritage Maison'}
                  </div>
                  <div className={styles.refNumber}>REF. {watch.ref}</div>
                  <div className={styles.collectionName}>{watch.name}</div>
                  <div className={styles.materialDescription}>
                    {watch.material}
                  </div>
                  <div className={styles.actionGroup}>
                    <button
                      className={`${styles.addBtn} ${
                        isInCart ? styles.addedBtn : ''
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!isInCart) addToCart(watch);
                        // Function: Moves an item from favorites directly into the shopping cart. Disables button if already added.
                      }}
                      disabled={isInCart}
                    >
                      {isInCart ? (
                        <Check size={16} />
                      ) : (
                        <ShoppingBag size={16} />
                      )}
                      {isInCart ? 'In Cart' : 'Add to Cart'}
                    </button>
                    <button
                      className={styles.removeBtn}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(watch);
                        // Function: Removes this specific item from the favorites list completely.
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className={styles.emptyState}>
            You have no favorite timepieces yet. Explore our collections.
          </div>
        )}
      </div>
    </div>
  );
};
export default Favorites;