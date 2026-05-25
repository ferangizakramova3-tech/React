import axios from "axios";
import Rodal from "rodal";
import "rodal/lib/rodal.css";
import { useEffect, useState } from "react";
import {
  addCar,
  clearCar,
  setCarDriv,
  setCarEngine,
  setCarFirstPay,
  setCarImg,
  setCarMonthPay,
  setCarName,
  setCarRange,
  setCars,
  setCarSec,
  setCarType,
} from "./carSlice";
import { useAppDispatch, useAppSelector } from "./hook";
import "./Car.css";

function Car() {
  const dispatch = useAppDispatch();
  const car = useAppSelector((state) => state.car);

  const [modal, setModal] = useState(false);

  useEffect(() => {
    getCars();
  }, []);

  const getCars = async () => {
    try {
      const { data } = await axios.get("http://localhost:3000/Cars");
      dispatch(setCars(data));
    } catch (error) {
      console.log(error);
    }
  };

  const handleOpen = () => {
    dispatch(clearCar());
    setModal(true);
  };

  const handleClose = () => {
    dispatch(clearCar());
    setModal(false);
  };

  const handleSave = async () => {
const imagePath = car.img.startsWith("/")? car.img: `/Kia Pictures/${car.img}`;

    const newCar =
      car.type === "range"
        ? {
            carName: car.carName,
            img: imagePath,
            firstPay: car.firstPay,
            monthPay: car.monthPay,
            sec: car.sec,
            type: car.type,
            range: car.range,
            driv: car.driv,
          }
        : {
            carName: car.carName,
            img: imagePath,
            firstPay: car.firstPay,
            monthPay: car.monthPay,
            sec: car.sec,
            type: car.type,
            engine: car.engine,
            driv: car.driv,
          };

    try {
      const { data } = await axios.post("http://localhost:3000/Cars", newCar);
      dispatch(addCar(data));
      dispatch(clearCar());
      setModal(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="admin-car">
      <div className="admin-car-header">
        <div>
          <h2>Car</h2>
          <p>Bosh sahifadagi mashinalarni boshqarish</p>
        </div>

        <button onClick={handleOpen}>+ Add Car</button>
      </div>

      <div className="admin-car-grid">
        {car.cars.map((item) => (
          <div className="admin-car-card" key={item.id}>
            <div className="admin-car-img">
              {item.img ? (
                <img src={item.img} alt={item.carName} />
              ) : (
                <span>No image</span>
              )}
            </div>

            <div className="admin-car-info">
              <h3>{item.carName}</h3>
              <p>{item.firstPay} so'mdan</p>

              <div className="admin-car-tags">
                <span>{item.sec}s</span>
                <span>{item.type === "range" ? `${item.range} km` : item.engine}</span>
                <span>{item.driv}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Rodal
        visible={modal}
        onClose={handleClose}
        width={520}
        height={640}
        customStyles={{
          background: "#0b1c29",
          borderRadius: "8px",
          padding: "0",
        }}
      >
        <div className="car-modal">
          <h3>Yangi mashina qo'shish</h3>

          <input
            value={car.carName}
            onChange={(e) => dispatch(setCarName(e.target.value))}
            placeholder="Mashina nomi"
          />

          <input
            value={car.img}
            onChange={(e) => dispatch(setCarImg(e.target.value))}
            placeholder="Rasm nomi: Rectangle.svg"
          />

          <input
            value={car.firstPay}
            onChange={(e) => dispatch(setCarFirstPay(e.target.value))}
            placeholder="Mashina narxi"
          />

          <input
            value={car.monthPay}
            onChange={(e) => dispatch(setCarMonthPay(e.target.value))}
            placeholder="Oylik to'lov"
          />

          <input
            value={car.sec}
            onChange={(e) => dispatch(setCarSec(e.target.value))}
            placeholder="Tezlikka erishadigan vaqti"
          />

          <select
            value={car.type}
            onChange={(e) =>
              dispatch(setCarType(e.target.value as "range" | "engine"))
            }
          >
            <option value="range">Range</option>
            <option value="engine">Engine</option>
          </select>

          {car.type === "range" ? (
            <input
              value={car.range}
              onChange={(e) => dispatch(setCarRange(e.target.value))}
              placeholder="Range: 541"
            />
          ) : (
            <input
              value={car.engine}
              onChange={(e) => dispatch(setCarEngine(e.target.value))}
              placeholder="Mashina motori: 2.5L MPI"
            />
          )}

          <select
            value={car.driv}
            onChange={(e) => dispatch(setCarDriv(e.target.value))}
          >
            <option value="AWD">AWD</option>
            <option value="FWD">FWD</option>
          </select>

          <button onClick={handleSave}>Saqlash</button>
        </div>
      </Rodal>
    </div>
  );
}

export default Car;