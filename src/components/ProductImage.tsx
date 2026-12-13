export interface ProductImageProps {
  src: string;
  alt: string;
  variant?: 'card' | 'hero';
}

/**
 * Menampilkan foto resmi menu Kopi Kenangan pada frame pedestal yang bersih.
 */
export function ProductImage({
  src,
  alt,
  variant = 'card',
}: ProductImageProps) {
  return (
    <div className={`product-image-frame ${variant}`}>
      <img
        src={src}
        alt={alt}
        className="product-image-img"
        loading={variant === 'hero' ? 'eager' : 'lazy'}
      />
    </div>
  );
}
