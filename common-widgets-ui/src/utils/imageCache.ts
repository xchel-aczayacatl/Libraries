const loadedImages = new Set<string>();

export function isImageCached(src?: string) {
  return !!src && loadedImages.has(src);
}

export function markImageAsLoaded(src: string) {
  loadedImages.add(src);
}

export function loadImageWithRetry(
  src: string,
  retries = 10,
  delay = 300
): Promise<void> {
  return new Promise((resolve, reject) => {
    let attempts = 0;

    const tryLoad = () => {
      const img = new Image();
      img.src = src;

      img.onload = () => resolve();

      img.onerror = () => {
        if (attempts < retries) {
          attempts++;
          setTimeout(tryLoad, delay);
        } else {
          reject();
        }
      };
    };

    tryLoad();
  });
}