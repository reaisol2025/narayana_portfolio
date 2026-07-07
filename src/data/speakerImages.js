/**
 * Drop conference / speaker photos in src/assets/speaker (jpg, jpeg, or png).
 * They auto-load into the Guest Speaker gallery tile.
 */

export const speakerImages = Object.entries(
  import.meta.glob('../assets/speaker/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }),
)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src]) => src);
