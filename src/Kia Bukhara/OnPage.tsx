import axios from "axios";
import { useEffect, useState } from "react";
import Rodal from "rodal";
import "rodal/lib/rodal.css";
import "./OnPage.css";

type OnPageItem = {
  id: string;
  CarName: string;
  video: string;
};

function OnPage() {
  const [modal, setModal] = useState(false);
  const [items, setItems] = useState<OnPageItem[]>([]);
  const [carName, setCarName] = useState("");
  const [video, setVideo] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    getOnPage();
    setTimeout(() => setVisible(true), 50);
  }, []);

  const getOnPage = async () => {
    try {
      const { data } = await axios.get("http://localhost:3000/OnPage");
      setItems(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleAdd = () => {
    setCarName("");
    setVideo("");
    setModal(true);
  };

  const handleSaqlash = async () => {
    if (!carName.trim() || !video.trim()) return;
    try {
      await axios.post("http://localhost:3000/OnPage", {
        CarName: carName,
        video: `/Kia Pictures/${video}`,  
      });
      setModal(false);
      getOnPage();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className={`onpage-admin ${visible ? "page-visible" : ""}`}>
      <div className="onpage-header">
        <div>
          <h2>OnPage</h2>
          <p>Bosh sahifadagi video va mashina nomini boshqarish</p>
        </div>
        <button onClick={handleAdd}>Add +</button>
      </div>

      <div className="onpage-list">
        {items.map((item, index) => (
          <div
            className={`onpage-card ${
              index % 2 === 0 ? "slide-from-left" : "slide-from-right"
            }`}
            style={{ animationDelay: `${index * 0.15}s` }}
            key={item.id}
          >
            <div className="card-info">
              <span className="card-label">Mashina nomi</span>
              <h3>{item.CarName || "Nomi kiritilmagan"}</h3>
            </div>

            <div className="card-video">
              <span className="card-label">Video</span>
              {item.video ? (
                <video className="video-player" controls>
                  <source src={item.video} /> 
                </video>
              ) : (
                <div className="video-empty">Video kiritilmagan</div>
              )}
            </div>
          </div>
        ))}
      </div>

      <Rodal
        visible={modal}
        onClose={() => setModal(false)}
        width={460}
        height={360}
        customStyles={{
          background: "#0b1c29",
          borderRadius: "8px",
          padding: "0",
        }}
      >
        <div className="onpage-modal">
          <h3>OnPage qo'shish</h3>
          <input
            value={carName}
            onChange={(e) => setCarName(e.target.value)}
            placeholder="Mashina nomi  (KIA K5)"
          />
          <input
            value={video}
            onChange={(e) => setVideo(e.target.value)}
            placeholder="Fayl nomi  (kia video.mp4)"
          />
          <button onClick={handleSaqlash}>Saqlash</button>
        </div>
      </Rodal>
    </div>
  );
}

export default OnPage;