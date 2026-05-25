import axios from "axios";
import { useEffect, useState } from "react";
import "./Test-Drayv.css";

type Model = {
  id: string;
  name: string;
  img: string;
  money: string;
  bigimg: string;
};

function Test_Drayv() {
  const [models, setModels] = useState<Model[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [model, setModel] = useState("");
  const [comment, setComment] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !model) return;

    setLoading(true);
    try {
      await axios.post("http://localhost:3000/test", {
        name: name.trim(),
        phone: phone.trim(),
        model,
        comment: comment.trim(),
        date: new Date().toLocaleDateString("uz-UZ", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        }),
      });

      setName("");
      setPhone("");
      setModel("");
      setComment("");
      setSuccess(true);
      setTimeout(() => setSuccess(false), 4500);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="drive-body">
      <div className="drive-container">
        <div className="drive-img sr-float" data-sr="left"></div>

        <div className="drive-child" data-sr="right">
          <h2 className="drive-stn">Test-drayvga yoziling</h2>

          <p className="drive-stn2">
            Kia haydash zavqini o'zingiz his qilib ko'ring. Formani to'ldiring
            va mutaxassislarimiz siz bilan bog'lanishadi.
          </p>

          {success && (
            <div className="drive-success">
              ✓ So'rovingiz muvaffaqiyatli yuborildi! Tez orada bog'lanamiz.
            </div>
          )}

          <form className="drive-form" onSubmit={handleSubmit}>
            <div className="drive-box">
              <input
                className="drive-inp1"
                placeholder="Ism"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                className="drive-inp1"
                placeholder="Telefon: +998 90 000 00 00"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <select
              className="drive-inp2"
              value={model}
              onChange={(e) => setModel(e.target.value)}
            >
              <option value="" disabled>
                Mashina modelini tanlang
              </option>
              {models.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>

            <textarea
              className="drive-inp3"
              placeholder="Izoh (ixtiyoriy)"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            ></textarea>

            <button
              className="drive-btn"
              type="submit"
              disabled={loading}
            >
              {loading ? "Yuborilmoqda..." : "Yuborish"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Test_Drayv;