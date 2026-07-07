import useInView from '../hooks/useInView';

/**
 * Wraps children and fades/slides them into view on scroll.
 * `as` sets the element tag, `delay` staggers entrance (seconds),
 * `variant` picks the motion direction.
 */
export default function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  variant = 'up',
  className = '',
  style,
  ...rest
}) {
  const [ref, inView] = useInView();

  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${variant} ${inView ? 'is-visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}s`, ...(style || {}) }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
