


export default function Header() {
    return (
        <header class="site-header">
    <div class="container site-header__container">

      
      <a class="logo site-header__logo" href="index.html">
        <img class="logo__img" src="./img/logo.svg" alt="Bookmark logo" width="149" height="25" />
      </a>

     
      <nav class="site-header__sitenav sitenav">
        <ul class="sitenav__list">
          <li class="sitenav__item">
            <a class="sitenav__link" href="#">Features</a>
          </li>
          <li class="sitenav__item">
            <a class="sitenav__link" href="#">Pricing</a>
          </li>
          <li class="sitenav__item">
            <a class="sitenav__link" href="#">Contact</a>
          </li>
        </ul>

        <a class="button button--red" href="#">Login</a>
      </nav>

    </div>
  </header>
    )
}