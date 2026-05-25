import axios from "axios";
import { useEffect, useState } from "react";
import "./Cars.css";

type Car = {
  id: string;
  carName: string;
  firstPay: string;
  monthPay: string;
  sec: string;
  img: string;
  type: "range" | "engine";
  driv: string;
  range?: string;
  engine?: string;
};

function Cars() {
  const [cars, setCars] = useState<Car[]>([]);

  useEffect(() => {
    getCars();
  }, []);

  const getCars = async () => {
    try {
      const { data } = await axios.get("http://localhost:3000/Cars");
      setCars(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="cars-section">
      {cars.map((car) => (
        <div className="cars-body" key={car.id}>
          <div className="cars-info">
            <h2>{car.carName}</h2>
            <h3>{car.firstPay} so'mdan</h3>
            <p>{car.monthPay} dan oylik to'lov</p>
            <span>Trade-in</span>
            <div className="cars-stats">
              <div className="cars-stat">
                <small>0-100 KM/H</small>
                <b>{car.sec}s</b>
              </div>
              <div className="cars-stat">
                <small>{car.type === "range" ? "RANGE" : "ENGINE"}</small>
                <b>{car.type === "range" ? `${car.range} km` : car.engine}</b>
              </div>
              <div className="cars-stat">
                <small>DRIVETRAIN</small>
                <b>{car.driv}</b>
              </div>
            </div>
            <button className="cars-btn">Azira qoldirish</button>
          </div>
          <div className="cars-image">
            {car.img ? <img src={car.img} alt={car.carName} /> : <div className="cars-no-img">No image</div>}
          </div>
        </div>
      ))}
    </section>
  );
}

export default Cars;
