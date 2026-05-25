import axios from "axios";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Models.css";
import { useNavigate } from "react-router-dom";

type Model = {
  id: string;
  name: string;
  img: string;
  bigimg: string;
  money: number;
};

function Models() {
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
const handleModel=()=>{
    navigate("model")
}
  return (
    <section className="models-section">
      <h2>Barcha Modellar</h2>

  <Swiper
  modules={[Navigation, Pagination, Autoplay]}
  spaceBetween={24}
  slidesPerView={3}
  navigation
  pagination={{ clickable: true }}
  autoplay={{
    delay: 2500,
    disableOnInteraction: false,
  }}
  loop={true}
  breakpoints={{
    0: { slidesPerView: 1 },
    700: { slidesPerView: 2 },
    1050: { slidesPerView: 3 },
  }}
  className="models-swiper"
>
  {models.map((item) => (
    <SwiperSlide key={item.id}>
      <div className="model-card">
        <h3>{item.name}</h3>
        <p>{item.money.toLocaleString("ru-RU")} so'mdan</p>
        <img src={item.img} alt={item.name} />
        <button>Batafsil</button>
      </div>
    </SwiperSlide>
  ))}
</Swiper>


      <button className="all-models-btn" onClick={handleModel}>Barcha Modellar</button>
    </section>
  );
}

export default Models;