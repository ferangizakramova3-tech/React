import "./Footer.css";

function Footer() {
  return (
    <footer className="footer-body">
      <div className="footer-container">
        <div className="footer-box footer-main">
          <span className="footer-logo">KIA</span>

          <p>
            O'zbekistonda rasmiy KIA distribyutori. Sifat va innovatsiya
            timsoli.
          </p>

          <div className="footer-social">
            <a href="#">Instagram</a>
            <a href="#">Telegram</a>
            <a href="#">Facebook</a>
          </div>
        </div>

        <div className="footer-box">
          <span>Sotuvlar</span>
          <a href="#">Barcha modellar</a>
          <a href="#">Maxsus takliflar</a>
          <a href="#">Korporativ mijozlarga</a>
        </div>

        <div className="footer-box">
          <span>Servis</span>
          <a href="#">Texnik xizmat ko'rsatish</a>
          <a href="#">Ehtiyot qismlar</a>
          <a href="#">Kafolat</a>
        </div>

        <div className="footer-box">
          <span>Kompaniya</span>
          <a href="#">Biz haqimizda</a>
          <a href="#">Yangiliklar</a>
          <a href="#">Kontaktlar</a>
        </div>
      </div>

      <div className="footer-container2">
        <p className="footer-stn">
          © 2024 KIA Uzbekistan. Barcha huquqlar himoyalangan.
        </p>

        <div className="footer-bottom-links">
          <a href="#">Maxfiylik siyosati</a>
          <a href="#">Ommaviy oferta</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;