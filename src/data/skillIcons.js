const iconFiles = import.meta.glob('../assets/skill-icons/*.png', {
  eager: true,
  import: 'default',
});

export const skillIcons = Object.fromEntries(
  Object.entries(iconFiles).map(([path, src]) => {
    const slug = path.split(/[/\\]/).pop()?.replace('.png', '') ?? '';
    return [slug, src];
  }),
);
