// import assets from '../assets'
import "./header.css"
import "../base/reset.css"
export const Header = () => {
  return (
    <div>
      <header className="header">
        <div className="header__top">
          <div className="container">
            <div className="header__top-content">
              <div className="location-container">
                <img src="../assets/images/icons/location-icon.svg" alt="location-icon" />
                <div className="region-check">
                  <span className="city">Shahar: </span>
                  <span className="city-name">Toshkent</span>
                </div>
                <a className="pickup-points" href="#">Topshirish punktlari</a>
              </div>
              <div className="center-banner">
                <p>Buyurtmangizni 1 kunda bepul yetkazib beramiz!</p>
              </div>
              <div className="header__top-right-links">
                <a href="#!">Savol-javoblar</a>
                <a href="#!">Buyurtmalarim</a>
                <div className="lang-change-uz" id="language-select">
                  <img src="../assets/images/icons/uzbek-logo.svg" alt="uzb logo" />
                  <span id="current-lang">O'zbekcha</span>
                  <div className="lang-change-opt" id="lang-options">
                    <div className="lang-opt" data-lang="uz">O'zbekcha</div>
                    <div className="lang-opt" data-lang="ru">Русский</div>
                    <div data-lang="en">English</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="header__main">
          <div className="container">
            <div className="header__main-content">
              <div className="top">
                <a href="https://uzummarketluminar.netlify.app" className="logo">
                  <img src="../assets/images/icons/logo.svg" alt="uzum market logo" />
                </a>
                <div className="search-sect">
                  <div className="catalog">
                    <button className="catalog-btn">
                      <img src="../assets/images/icons/catalog-icon.svg" alt="catalog-btn" />
                    </button>
                    <span>Katalog</span>
                  </div>
                  <div className="search-bar">
                    <input type="text" placeholder="Mahsulotlar va turkumlar izlash" />
                    <button className="search-btn">
                      <img src="../assets/images/icons/search-icon.svg" alt="search-btn" />
                    </button>
                  </div>
                </div>
                <div className="store-action-buttons">
                  <div className="action profile-action">
                    <button className="open-modal-button" href="#!" htmlFor="login-modal">
                      <img src="../assets/images/icons/profile-icon.svg" alt="profile-icon" />
                      <span>Kirish</span>
                    </button>
                  </div>
                  <div className="action favorites-action">
                    <a href="favourites.html">
                      <img src="../assets/images/icons/heart-icon.svg" alt="favorites-icon" />
                      <span>Saralangan</span>
                    </a>
                  </div>
                  <div className="action basket-action">
                    <a href="basket.html">
                      <img src="../assets/images/icons/basket-icon.svg" alt="basket-icon" />
                      <span>Savat</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="bottom">
                <div className="nav">
                  <div className="credit">
                    <a href="#!">
                      <img src="../assets/images/icons/credit-icon.svg" alt="credit-icon" />
                      <span>Muddatli to'lov</span>
                    </a>
                  </div>
                  <div className="categories">
                    <a className="category-item" href="#!">Elektronika</a>
                    <a className="category-item" href="#!">Maishiy texnika</a>
                    <a className="category-item" href="#!">Kiyim</a>
                    <a className="category-item" href="#!">Poyabzallar</a>
                    <a className="category-item" href="#!">Aksessuarlar</a>
                    <a className="category-item" href="#!">Goʻzallik va parvarish</a>
                    <a className="category-item" href="#!">Salomatlik</a>
                    <a className="category-item" href="#!">Uy-roʻzgʻor buyumlari</a>
                    <a className="category-item" href="#!">Qurilish va taʼmirlash</a>
                  </div>
                  <div>
                    <button className="more-category">
                      Yana
                      <img src="../assets/images/icons/chevron-down-gray.svg" alt="chevron-down-gray" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};