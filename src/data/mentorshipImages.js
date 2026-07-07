/**
 * Drop mentorship / career coach photos in src/assets/mentorship (jpg, jpeg, or png).
 * They auto-load into the Career Coach gallery tile.
 */

export const mentorshipImages = Object.entries(
  import.meta.glob('../assets/mentorship/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }),
)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src]) => src);
