

import axios from "axios";
import { useEffect, useState } from "react";
import "./Test.css";

type TestItem = {
  id: string;
  name: string;
  phone: string;
  model: string;
  comment: string;
  date: string;
};

function Test() {
  const [items, setItems] = useState<TestItem[]>([]);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const { data } = await axios.get("http://localhost:3000/test");
      setItems(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`http://localhost:3000/test/${id}`);
      setItems((prev) => prev.filter((i) => i.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="test-admin">
      <div className="test-admin-header">
        <div>
          <h2>Test Drayv So'rovlari</h2>
          <p>Foydalanuvchilarning test drayv so'rovlarini boshqarish</p>
        </div>
        <span className="test-badge">{items.length} ta so'rov</span>
      </div>

      {items.length === 0 ? (
        <div className="test-empty">
          <div className="test-empty-icon">🚗</div>
          <p>Hozircha test drayv so'rovlari yo'q</p>
          <small>Bosh sahifadagi formadan yuborilgan so'rovlar shu yerda ko'rinadi</small>
        </div>
      ) : (
        <div className="test-grid">
          {items.map((item, index) => (
            <div
              className="test-card"
              key={item.id}
              style={{ animationDelay: `${index * 0.07}s` }}
            >
   
              <div className="test-card-top">
                <div className="test-avatar">
                  {item.name?.charAt(0)?.toUpperCase() ?? "?"}
                </div>
                <div className="test-card-meta">
                  <h3>{item.name}</h3>
                  <span className="test-model-tag">{item.model}</span>
                </div>
                <button
                  className="test-delete-btn"
                  onClick={() => handleDelete(item.id)}
                  title="O'chirish"
                >
                  ×
                </button>
              </div>

       
              <div className="test-divider" />

             
              <div className="test-card-body">
                <div className="test-row">
                  <span className="test-row-label">📞 Telefon</span>
                  <b className="test-row-value">{item.phone}</b>
                </div>

                <div className="test-row">
                  <span className="test-row-label">🚗 Model</span>
                  <b className="test-row-value">{item.model}</b>
                </div>

                {item.comment && (
                  <div className="test-row test-row-col">
                    <span className="test-row-label">💬 Izoh</span>
                    <p className="test-comment-text">{item.comment}</p>
                  </div>
                )}

                {item.date && (
                  <div className="test-row">
                    <span className="test-row-label">📅 Sana</span>
                    <b className="test-row-value">{item.date}</b>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Test;