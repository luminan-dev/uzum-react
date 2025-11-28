export const Home = () => {
  return (
    <main className="main">
      <div className="container">
        <div className="main__content all-products">
          {/* Swiper */}
          <div className="swiper Hero-swiper">
            <div className="swiper-wrapper">
              <div className="swiper-slide">
                <a className="product-link" href="#!">
                  <img className="slide-img" src="../../assets/images/swiper-slide1.png" alt="slide1" />
                </a>
              </div>
              <div className="swiper-slide">
                <a className="product-link" href="#!">
                  <img className="slide-img" src="../../assets/images/swiper-slide2.jpg" alt="slide2" />
                </a>
              </div>
              <div className="swiper-slide">
                <a className="product-link" href="#!">
                  <img className="slide-img" src="../../assets/images/swiper-slide3.png" alt="slide3" />
                </a>
              </div>
              <div className="swiper-slide">
                <a className="product-link" href="#!">
                  <img className="slide-img" src="../../assets/images/swiper-slide4.png" alt="slide4" />
                </a>
              </div>
              <div className="swiper-slide">
                <a className="product-link" href="#!">
                  <img className="slide-img" src="../../assets/images/swiper-slide5.png" alt="slide5" />
                </a>
              </div>
            </div>
            <div className="swiper-button-next">
              <img src="../../assets/images/icons/arrow-right.svg" alt="" />
            </div>
            <div className="swiper-button-prev">
              <img src="../../assets/images/icons/arrow-left.svg" alt="" />
            </div>
            <div className="swiper-pagination"></div>
          </div>

          <section className="product-section">
            <div className="container" />
            <h1 className="product-section-title">
              Arzon narxlar <img src="../../assets/images/icons/chevron-right.svg" alt="chevron-right" />
            </h1>
            <div className="cards">
              {/* 1-karta */}
              <div className="card">
                <div className="img-part">
                  <div className="action">Aksiya</div>
                  <img src="../../assets/images/product-image1.png" alt="product image" />
                  <i className="fa-regular fa-heart"></i>
                </div>
                <div className="text-part">
                  <div className="about-product">
                    <p>Smartfon Xiaomi Redmi Note 13, 6/128 GB, 8/128 GB, 8/256GB,…</p>
                    <div className="comments">
                      <i className="bx bxs-star"></i>
                      <p>4.5 (123 sharsh)</p>
                    </div>
                    <b className="d_p">4 920 so'm/oyiga</b>
                  </div>
                  <div className="buy">
                    <div className="price">
                      <b>57 000 so'm</b>
                      <p>41 000 so'm</p>
                    </div>
                    <img src="../../assets/images/icons/add-product-icon.svg" alt="add-product-icon" />
                  </div>
                </div>
              </div>

              {/* Qolgan 4 ta karta ham xuddi shu tarzda */}
              <div className="card">
                <div className="img-part">
                  <div className="action">Aksiya</div>
                  <img src="../../assets/images/product_image_2.png" alt="product image" />
                  <i className="fa-regular fa-heart"></i>
                </div>
                <div className="text-part">
                  <div className="about-product">
                    <p>Smartfon Xiaomi Redmi Note 13, 6/128 GB, 8/128 GB, 8/256GB,…</p>
                    <div className="comments">
                      <i className="bx bxs-star"></i>
                      <p>4.5 (123 sharsh)</p>
                    </div>
                    <b className="d_p">4 920 so'm/oyiga</b>
                  </div>
                  <div className="buy">
                    <div className="price">
                      <b>57 000 so'm</b>
                      <p>41 000 so'm</p>
                    </div>
                    <img src="../../assets/images/icons/add-product-icon.svg" alt="add-product-icon" />
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="img-part">
                  <div className="action">Aksiya</div>
                  <img src="../../assets/images/product_image_3.png" alt="product image" />
                  <i className="fa-regular fa-heart"></i>
                </div>
                <div className="text-part">
                  <div className="about-product">
                    <p>Smartfon Xiaomi Redmi Note 13, 6/128 GB, 8/128 GB, 8/256GB,…</p>
                    <div className="comments">
                      <i className="bx bxs-star"></i>
                      <p className="rating">
                        <img src="../../assets/images/icons/rating-star.svg" alt="star" />
                        4.5 (123 sharh)
                      </p>
                    </div>
                    <b className="d_p">4 920 so'm/oyiga</b>
                  </div>
                  <div className="buy">
                    <div className="price">
                      <b>57 000 so'm</b>
                      <p>41 000 so'm</p>
                    </div>
                    <img src="../../assets/images/icons/add-product-icon.svg" alt="add-product-icon" />
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="img-part">
                  <div className="action">Aksiya</div>
                  <img src="../../assets/images/product_image_4.png" alt="product image" />
                  <i className="fa-regular fa-heart"></i>
                </div>
                <div className="text-part">
                  <div className="about-product">
                    <p>Smartfon Xiaomi Redmi Note 13, 6/128 GB, 8/128 GB, 8/256GB,…</p>
                    <div className="comments">
                      <i className="bx bxs-star"></i>
                      <p>4.5 (123 sharsh)</p>
                    </div>
                    <b className="d_p">4 920 so'm/oyiga</b>
                  </div>
                  <div className="buy">
                    <div className="price">
                      <b>57 000 so'm</b>
                      <p>41 000 so'm</p>
                    </div>
                    <img src="../../assets/images/icons/add-product-icon.svg" alt="add-product-icon" />
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="img-part">
                  <div className="action">Aksiya</div>
                  <img src="../../assets/images/product_image_5.png" alt="product image" />
                  <i className="fa-regular fa-heart"></i>
                </div>
                <div className="text-part">
                  <div className="about-product">
                    <p>Smartfon Xiaomi Redmi Note 13, 6/128 GB, 8/128 GB, 8/256GB,…</p>
                    <div className="comments">
                      <i className="bx bxs-star"></i>
                      <p>4.5 (123 sharsh)</p>
                    </div>
                    <b className="d_p">4 920 so'm/oyiga</b>
                  </div>
                  <div className="buy">
                    <div className="price">
                      <b>57 000 so'm</b>
                      <p>41 000 so'm</p>
                    </div>
                    <img src="../../assets/images/icons/add-product-icon.svg" alt="add-product-icon" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};
