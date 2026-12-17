
import { useEffect, useState } from 'react';
import { getImage } from '../../utils/imageDatabase';

export default function QuestionImage({
  src,
  imageId,
  alt = 'Question diagram',
}) {
  const [imageUrl, setImageUrl] = useState(null);

  useEffect(() => {
    let objectUrl;

    if (!imageId) {
      setImageUrl(src || null);
      return;
    }

    let active = true;

    getImage(imageId)
      .then((blob) => {
        if (!active) return;

        if (blob) {
          objectUrl = URL.createObjectURL(blob);
          setImageUrl(objectUrl);
        } else {
          setImageUrl(src || null);
        }
      })
      .catch(() => {
        if (active) setImageUrl(src || null);
      });

    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [src, imageId]);

  if (!imageUrl) return null;

  return (
    <figure className="my-4 overflow-hidden rounded-lg border border-line bg-surface-soft p-2">
      <img
        src={imageUrl}
        alt={alt}
        className="mx-auto max-h-64 w-full max-w-md object-contain"
      />
    </figure>
  );
}
