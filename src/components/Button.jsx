/**
 * Hlavné tlačidlo dizajnového systému.
 * variant: 'primary' (modré) | 'danger' (červené) | 'secondary' (obrys) | 'text'
 * Ak dostane `href`, vykreslí sa ako odkaz (napr. tel:112).
 */
export default function Button({
  variant = 'primary',
  icon: Icon,
  href,
  type = 'button',
  className = '',
  children,
  ...rest
}) {
  const classes = `button button--${variant} ${className}`.trim();
  const content = (
    <>
      {Icon && <Icon className="button__icon" size={21} aria-hidden="true" />}
      <span>{children}</span>
    </>
  );

  if (href) {
    return (
      <a className={classes} href={href} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} type={type} {...rest}>
      {content}
    </button>
  );
}
