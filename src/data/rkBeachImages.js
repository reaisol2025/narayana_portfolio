/**
 * Drop RK Beach, Vizag photos in src/assets/rk-beach (jpg, jpeg, or png).
 * They auto-load into the RK Beach, Vizag gallery tile.
 */

export const rkBeachImages = Object.entries(
  import.meta.glob('../assets/rk-beach/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }),
)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src]) => src);
