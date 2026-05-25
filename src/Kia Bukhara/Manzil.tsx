import "./Manzil.css";

function Manzil() {
  return (
    <section className="manzil-body">
      <h2 className="manzil-stn">Manzil</h2>

      <div className="manzil-container">
        <div className="manzil-img"></div>

        <div className="manzil-box">
          <h3 className="manzil-stn2">Kia Bukhara</h3>

          <div className="manzil-child">
            <div className="manzil-icon manzil-icon1"></div>
            <div className="manzil-stn3">Buxoro sh, KHAY 23-uy</div>
          </div>

          <div className="manzil-child">
            <div className="manzil-icon manzil-icon2"></div>
            <div className="manzil-stn3">+998 71 215 70 07</div>
          </div>

          <div className="manzil-child">
            <div className="manzil-icon manzil-icon3"></div>
            <div className="manzil-stn3">Har kuni: 09:00 — 20:00</div>
          </div>

          <button className="drive-call">Qo'ng'iroq qilish</button>
        </div>
      </div>
    </section>
  );
}

export default Manzil;
