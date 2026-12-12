import logo from '../../assets/apple.svg'

export function Header() {
  return (
    <header>
      <img src={logo} alt="Logo" width={30} height={30} />
      <nav className="navheader">
        Sign in
        <a href="/" className="header-links">Sign up</a>
        <a href="/" className="header-links">FAQ</a>
      </nav>
      <label className="width-control">
        <input
          type="checkbox"
          id="contrast-toggle"
          onChange={(event) => document.body.classList.toggle('contrast', event.currentTarget.checked)}
        />
        Изменить контрастность
      </label>
    </header>
  )
}