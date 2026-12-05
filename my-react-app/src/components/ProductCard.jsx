import { useState } from 'react';

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">' +
      '<rect width="600" height="400" fill="#ebe2d5"/>' +
      '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#6b5e57" font-family="Georgia, serif" font-size="28">IboQand</text>' +
      '</svg>'
  );

/**
 * Reusable patisserie product card with favorite toggle, quick-view trigger,
 * localized category badge, and formatted tabular pricing.
 */
export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onQuickView,
  formatPrice,
  getLocalizedText,
  t,
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const imgSrc =
    product.image && failedSrc !== product.image ? product.image : FALLBACK_SVG;

  const title = getLocalizedText(product.name);
  const description = getLocalizedText(product.description);
  const categoryLabel = t.categories[product.category] || product.category;

  return (
    <article className="ibo-card">
      <div className="ibo-card-media">
        <img
          src={imgSrc}
          alt={title}
          className="ibo-card-img"
          loading="lazy"
          onError={() => setFailedSrc(product.image || FALLBACK_SVG)}
        />
        <span className="ibo-card-tag">{categoryLabel}</span>
        <button
          type="button"
          className={`ibo-fav-btn ${isFavorite ? 'is-liked' : ''}`}
          onClick={() => onToggleFavorite(product.id)}
          aria-label={isFavorite ? t.actions.removeFav : t.actions.addFav}
          title={isFavorite ? t.actions.removeFav : t.actions.addFav}
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill={isFavorite ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      <div className="ibo-card-body">
        <div className="ibo-card-meta">
          <span>{product.origin || 'Toshkent Atelye'}</span>
          <span>★ {product.rating || '4.9'}</span>
        </div>

        <h3 className="ibo-card-title">{title}</h3>
        <p className="ibo-card-desc">{description}</p>

        <div className="ibo-card-footer">
          <div>
            <span className="ibo-price">{formatPrice(product.price)}</span>
            <span className="ibo-weight">{product.weight || '450 g'}</span>
          </div>

          <div className="ibo-card-btns">
            <button
              type="button"
              className="ibo-btn ibo-btn-ghost ibo-btn-sm"
              onClick={() => onQuickView(product)}
            >
              {t.actions.details}
            </button>
            <button
              type="button"
              className="ibo-btn ibo-btn-primary ibo-btn-sm"
              onClick={() => onAddToCart(product)}
            >
              {t.actions.addToCart}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
