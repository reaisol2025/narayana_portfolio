/**
 * Drop Founders Connect photos in src/assets/founders-connect (jpg, jpeg, or png).
 * They auto-load into the Founders Connect gallery tile.
 */

export const foundersConnectImages = Object.entries(
  import.meta.glob('../assets/founders-connect/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }),
)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src]) => src);
