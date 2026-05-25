import axios from "axios";
import { useEffect, useState } from "react";
import Rodal from "rodal";
import "rodal/lib/rodal.css";
import {
  addComplectation,
  addModel,
  clearModel,
  deleteComplectation,
  setComplectDescription,
  setComplectName,
  setComplectPrice,
  setModelBigImg,
  setModelCategory,
  setModelImg,
  setModelMoney,
  setModelName,
  setModels,
} from "./modelSlice";
import { useAppDispatch, useAppSelector } from "./hook";
import "./Model.css";

function Model() {
  const dispatch = useAppDispatch();
  const model = useAppSelector((state) => state.model);

  const [modal, setModal] = useState(false);

  useEffect(() => {
    getModels();
  }, []);

  const getModels = async () => {
    try {
      const { data } = await axios.get("http://localhost:3000/models");
      dispatch(setModels(data));
    } catch (error) {
      console.log(error);
    }
  };

  const makeImagePath = (value: string) => {
return value.startsWith("/") ? value : `/Kia Pictures/${value}`;
  };

  const handleOpen = () => {
    dispatch(clearModel());
    setModal(true);
  };

  const handleClose = () => {
    dispatch(clearModel());
    setModal(false);
  };

  const handleSave = async () => {

    const newModel = {
      name: model.name,
      category: model.category,
      img: makeImagePath(model.img),
      bigimg: makeImagePath(model.bigimg),
      money: model.money,
      complectations: model.complectations,
      features: [
        {
          id: "1",
          title: "Aqlli texnologiyalar va mislsiz qulaylik",
          description:
            "Interyer haydovchi atrofida qurilgan. Zamonaviy ekran va yuqori sifatli materiallar har bir safarni qulay qiladi.",
          img: makeImagePath(model.bigimg),
        },
        {
          id: "2",
          title: "Qulay salon va zamonaviy boshqaruv",
          description:
            "Keng salon, qulay o'rindiqlar va zamonaviy texnologiyalar haydash zavqini oshiradi.",
          img: makeImagePath(model.bigimg),
        },
      ],
    };

    try {
      const { data } = await axios.post(
        "http://localhost:3000/models",
        newModel
      );
      dispatch(addModel(data));
      dispatch(clearModel());
      setModal(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="admin-model">
      <div className="admin-model-header">
        <div>
          <h2>Models</h2>
          <p>Model, rasm, narx va komplektatsiyalarni boshqarish</p>
        </div>

        <button onClick={handleOpen}>+ Add Model</button>
      </div>

      <div className="admin-model-grid">
        {model.models.map((item) => (
          <div className="admin-model-card" key={item.id}>
            <div className="admin-model-img">
              {item.img ? (
                <img src={item.img} alt={item.name} />
              ) : (
                <span>No image</span>
              )}
            </div>

            <div className="admin-model-info">
              <h3>{item.name}</h3>
              <span>{item.category}</span>
              <p>{item.money} UZS</p>
              <small>{item.complectations?.length || 0} komplektatsiya</small>
            </div>
          </div>
        ))}
      </div>

      <Rodal
        visible={modal}
        onClose={handleClose}
        width={650}
        height={760}
        customStyles={{
          background: "#0b1c29",
          borderRadius: "8px",
          padding: "0",
        }}
      >
        <div className="model-modal">
          <h3>Yangi model qo'shish</h3>

          <input
            value={model.name}
            onChange={(e) => dispatch(setModelName(e.target.value))}
            placeholder="Model nomi: Kia K5"
          />

          <input
            value={model.category}
            onChange={(e) => dispatch(setModelCategory(e.target.value))}
            placeholder="Kategoriya: Business Sedan"
          />

          <input
            value={model.img}
            onChange={(e) => dispatch(setModelImg(e.target.value))}
            placeholder="Kichik rasm: kia k5.svg"
          />

          <input
            value={model.bigimg}
            onChange={(e) => dispatch(setModelBigImg(e.target.value))}
            placeholder="Katta rasm: k5-big.jpg"
          />

          <input
            value={model.money}
            onChange={(e) => dispatch(setModelMoney(e.target.value))}
            placeholder="Boshlang'ich narxi: 349 900 000"
          />

          <div className="model-complect-box">
            <h4>Komplektatsiya qo'shish</h4>

            <select
              value={model.complectName}
              onChange={(e) => dispatch(setComplectName(e.target.value))}
            >
              <option value="Comfort">Comfort</option>
              <option value="Luxe">Luxe</option>
              <option value="Prestige">Prestige</option>
              <option value="Style">Style</option>
              <option value="GT Line Premium">GT Line Premium</option>
            </select>

            <input
              value={model.complectDescription}
              onChange={(e) => dispatch(setComplectDescription(e.target.value))}
              placeholder="Tavsif: LED fara, kruiz-kontrol..."
            />

            <input
              value={model.complectPrice}
              onChange={(e) => dispatch(setComplectPrice(e.target.value))}
              placeholder="Narxi: 349 900 000"
            />

            <button type="button" onClick={() => dispatch(addComplectation())}>
              Komplektatsiya qo'shish
            </button>
          </div>

          <div className="complect-preview">
            {model.complectations.map((item) => (
              <div className="complect-preview-item" key={item.id}>
                <div>
                  <b>{item.name}</b>
                  <p>{item.description}</p>
                  <span>{item.price} UZS</span>
                </div>

                <button onClick={() => dispatch(deleteComplectation(item.id))}>
                  O'chirish
                </button>
              </div>
            ))}
          </div>

          <button onClick={handleSave}>Saqlash</button>
        </div>
      </Rodal>
    </div>
  );
}

export default Model;