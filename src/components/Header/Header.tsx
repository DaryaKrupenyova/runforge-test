import "./Header.css";

export function Header() {
  return (
    <header className="header">
      <div className="container header__container">
        <div className="header__brand">
          <span className="header__logo">runforge</span>
          <span className="header__separator">/</span>
          <span className="header__workspace">Workspace</span>
        </div>

        <span className="header__page">Runs</span>
      </div>
    </header>
  );
}
