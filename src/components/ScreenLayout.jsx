/**
 * Spoločná kostra obrazovky: obsah hore, akcie prichytené dole.
 * `as="form"` umožní, aby tlačidlo v akciách odoslalo formulár.
 */
export default function ScreenLayout({ as: Tag = 'div', actions, children, ...rest }) {
  return (
    <main className="screen">
      <Tag className="screen__body" {...rest}>
        <div className="screen__content">{children}</div>
        {actions && <div className="screen__actions">{actions}</div>}
      </Tag>
    </main>
  );
}
