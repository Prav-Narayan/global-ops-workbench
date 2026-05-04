type HeaderProps={
    title:string;
}

function Header({title}:HeaderProps) {
  return (
    <header>
        <nav>{title}</nav>

    </header>
  )
}
export default Header;
