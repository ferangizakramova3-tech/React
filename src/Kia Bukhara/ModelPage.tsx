import axios from "axios";
import { useEffect, useState } from "react";
import Novbar from "./Novbar";
import "./ModelPage.css";
import { useNavigate } from "react-router-dom";

type Model = {
  id: string;
  name: string;
  img: string;
  money: string;
  bigimg: string;
};

function ModelPage() {
  const [models, setModels] = useState<Model[]>([]);
const navigate=useNavigate()
  useEffect(() => {
    getModels();
  }, []);

  const getModels = async () => {
    try {
      const { data } = await axios.get("http://localhost:3000/models");
      setModels(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="model-page">
      <Novbar />

      <section className="model-page-section">
        <h1>Modellar</h1>

        <div className="model-page-grid">
          {models.map((item) => (
            <div className="model-page-card" key={item.id}>
              <img src={item.img} alt={item.name} />

              <div className="model-page-info">
                <h3>{item.name}</h3>
                <span>Boshlang'ich narxi</span>
                <p>{item.money} UZS</p>

                <button onClick={()=>navigate(item.id)}>Batafsil +</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ModelPage;