import "./Novbar.css";
const logo = "/Kia Pictures/logo.svg";

function Novbar() {
  return (
    <header className="novbar-body">
      <div className="novbar-logo">
        <img className="logo" src={logo} alt="KIA" />
      </div>

      <ul className="novbar-menu">
        <li>Modellar</li>
        <li>Takliflar</li>
        <li>Test-Drayv</li>
        <li>Yangiliklar</li>
        <li>Biz haqimizda</li>
      </ul>

      <button className="novbar-button">Bog'lanish</button>
    </header>
  );
}

export default Novbar;
