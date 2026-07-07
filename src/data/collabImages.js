/**
 * Drop collaboration / team photos in src/assets/collab (jpg, jpeg, or png).
 * They auto-load into the "Team Moments" collaboration gallery tile.
 */

export const collabImages = Object.entries(
  import.meta.glob('../assets/collab/*.{jpg,jpeg,png,JPG,JPEG,PNG,webp,WEBP}', {
    eager: true,
    import: 'default',
  }),
)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src]) => src);
