import axios from "axios";
import { useEffect, useState } from "react";
import Novbar from "./Novbar";
import "./Header.css";

type OnPageItem = {
  id: number;
  video: string;
  CarName: string;
};

function Header() {
  const [page, setPage] = useState<OnPageItem[]>([]);

  useEffect(() => {
    getOnPage();
  }, []);

  const getOnPage = async () => {
    try {
      const { data } = await axios.get("http://localhost:3000/OnPage");
      setPage(data);
    } catch (error) {
      console.log(error);
    }
  };

  const hero = page[page.length - 1];

  return (
    <header className="header">
      <Novbar />

      <section className="hero-section">
        {hero?.video ? (
          <video
            className="hero-video"
            src={hero.video}  
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <div className="hero-fallback"></div>
        )}

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1>{hero?.CarName || "KIA"}</h1>

          <div className="hero-buttons">
            <button className="hero-btn hero-btn-light">Batafsil</button>
            <button className="hero-btn hero-btn-dark">Test-Drayv</button>
          </div>
        </div>

        <div className="hero-line"></div>
      </section>
    </header>
  );
}

export default Header;
