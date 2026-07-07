/**
 * Drop volunteering photos here (jpg, jpeg, or png).
 * Name them in order, e.g. volunteer-1.jpg, volunteer-2.jpg …
 * They auto-load into the Community Volunteering gallery tile.
 */

export const volunteeringImages = Object.entries(
  import.meta.glob('../assets/volunteering/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }),
)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src]) => src);
