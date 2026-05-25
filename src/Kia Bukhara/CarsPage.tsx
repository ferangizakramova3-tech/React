import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Novbar from "./Novbar";
import "./CarsPage.css";
import Footer from "./Footer";

type Complectation = {
  id: string;
  name: string;
  description: string;
  price: string;
};

type Feature = {
  id: string;
  title: string;
  description: string;
  img: string;
};

type Model = {
  id: string;
  name: string;
  category: string;
  img: string;
  bigimg: string;
  money: string;
  complectations: Complectation[];
  features: Feature[];
};

function CarsPage() {
  const { id } = useParams();
  const [car, setCar] = useState<Model | null>(null);

  useEffect(() => {
    getCar();
  }, [id]);

  const getCar = async () => {
    try {
      const { data } = await axios.get(`http://localhost:3000/models/${id}`);
      setCar(data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!car) {
    return (
      <div className="car-page">
        <Novbar />
        <div className="car-loading">Yuklanmoqda...</div>
      </div>
    );
  }

  return (
    <div className="car-page">
      <Novbar />
<section
  className="car-hero"
  style={{ backgroundImage: `url('${car.bigimg}')` }} 
>
  <div className="car-hero-overlay">
    <span>{car.category}</span>
    <h1>{car.name}</h1>
    <p>
      Boshlang'ich narxi <b>{car.money} UZS</b>
    </p>
    <button>Prays listni yuklab oling</button>
  </div>
</section>

      <section className="complect-section">
        <h2>Komplektatsiyalar</h2>
        <p>Sizning turmush tarzingizga mos keladigan versiyani tanlang.</p>

        <div className="complect-list">
          {car.complectations.map((item) => (
            <div className="complect-card" key={item.id}>
              <div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>

              <div className="complect-price">
                <span>Narxi</span>
                <b>{item.price} UZS</b>
              </div>

              <button>Sotib olish</button>
            </div>
          ))}
        </div>
      </section>

      <section className="car-features">
        {car.features.map((item, index) => (
          <div
            className={`car-feature ${index % 2 === 1 ? "reverse" : ""}`}
            key={item.id}
          >
            <div className="car-feature-img">
              <img src={item.img} alt={item.title} />
            </div>

            <div className="car-feature-text">
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </section>
      <div><Footer/></div>
    </div>
  );
}

export default CarsPage;