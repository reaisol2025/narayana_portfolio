/**
 * Drop work experience photos in src/assets/Work (jpg, jpeg, or png).
 * They auto-load into Work Experience gallery tiles and the About page.
 */

export const workImages = Object.entries(
  import.meta.glob('../assets/Work/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }),
)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src]) => src);
