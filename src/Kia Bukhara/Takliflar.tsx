import "./Takliflar.css";

function Takliflar() {
  return (
    <section className="takliflar-container">
      <h2 className="taklif-stn">Takliflar</h2>

      <div className="takliflar-grid">
        <div className="taklif-card kredit-card">
          <div className="taklif-content">
            <h3>Kredit takliflari</h3>

            <p>
              Yillik 12% dan boshlanuvchi imtiyozli kredit shartlari bilan
              orzuingizdagi avtomobilni oling.
            </p>

            <button className="taklif-link">
              <span>Ko'proq bilish</span>
              <span className="icon"></span>
            </button>
          </div>
        </div>

        <div className="taklif-card servis-card">
          <div className="taklif-content">
            <h3>Servis</h3>

            <p>
              Servis xizmatlari va ehtiyot qismlari uchun maxsus mavsumiy
              chegirmalarimizdan foydalaning.
            </p>

            <button className="taklif-link">
              <span>Ko'proq bilish</span>
              <span className="icon"></span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Takliflar;