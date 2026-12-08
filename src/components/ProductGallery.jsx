
import { useState } from "react";
import { Package } from "lucide-react";

function ProductGallery({ images = [], productName }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [failedImages, setFailedImages] = useState([]);

  const validImages = images.filter(
    (image) => image.url && image.mime?.startsWith("image/")
  );

  const selectedImage = validImages[selectedIndex];

  function handleImageError(url) {
    setFailedImages((previous) =>
      previous.includes(url) ? previous : [...previous, url]
    );
  }

  return (
    <div className="min-w-0">

      {/* Main Product Image */}
      <div className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-black/10 bg-gray-50">
        {selectedImage &&
        !failedImages.includes(selectedImage.url) ? (
          <img
            src={selectedImage.url}
            alt={selectedImage.alternativeText || productName}
            className="h-full w-full object-contain p-8"
            onError={() => handleImageError(selectedImage.url)}
          />
        ) : (
          <div className="text-center text-gray-400">
            <Package size={64} className="mx-auto" />

            <p className="mt-4 text-sm">
              Image unavailable
            </p>
          </div>
        )}
      </div>

      {/* Image Thumbnails */}
      {validImages.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
          {validImages.map((image, index) => {
            const thumbnail =
              image.formats?.thumbnail?.url || image.url;

            return (
              <button
                key={image.documentId || image.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View product image ${index + 1}`}
                aria-pressed={selectedIndex === index}
                className={`flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border-2 bg-gray-50 transition sm:h-24 sm:w-24 ${
                  selectedIndex === index
                    ? "border-black"
                    : "border-black/10 hover:border-black/40"
                }`}
              >
                {failedImages.includes(thumbnail) ? (
                  <Package
                    size={24}
                    className="text-gray-400"
                  />
                ) : (
                  <img
                    src={thumbnail}
                    alt={
                      image.alternativeText ||
                      `${productName} ${index + 1}`
                    }
                    loading="lazy"
                    onError={() => handleImageError(thumbnail)}
                    className="h-full w-full object-contain p-2"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}

    </div>
  );
}

export default ProductGallery;
