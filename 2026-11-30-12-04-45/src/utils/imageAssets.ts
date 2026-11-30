const imageUrls = import.meta.glob<string>('../assets/images/*', {
  eager: true,
  import: 'default',
  query: '?url',
});

export const imageUrl = (fileName: string): string => {
  const url = imageUrls[`../assets/images/${fileName}`];
  if (!url) {
    throw new Error(`Unknown game image: ${fileName}`);
  }
  return url;
};
