import { Route, Routes } from "react-router-dom";
import Header from "./Kia Bukhara/Header";
import Cars from "./Kia Bukhara/Cars";
import Models from "./Kia Bukhara/Models";
import Takliflar from "./Kia Bukhara/Takliflar";
import Muddatli from "./Kia Bukhara/Muddatli";
import Test_Drayv from "./Kia Bukhara/Test_Drayv";
import Manzil from "./Kia Bukhara/Manzil";
import Footer from "./Kia Bukhara/Footer";
import ModelPage from "./Kia Bukhara/ModelPage";
import CarsPage from "./Kia Bukhara/CarsPage";
import Admin from "./Kia Bukhara/Admin";
import OnPage from "./Kia Bukhara/OnPage";
import Car from "./Kia Bukhara/Car";
import Model from "./Kia Bukhara/Model";
import Test from "./Kia Bukhara/Test";

function HomePage() {
  return (
    <>
      <Header />
      <Cars />
      <Models />
      <Takliflar />
      <Muddatli />
      <Test_Drayv />
      <Manzil />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/model" element={<ModelPage />} />
      <Route path="/model/:id" element={<CarsPage />} />

      <Route path="/admin" element={<Admin />}>
        <Route index element={<OnPage />} />
        <Route path="page" element={<OnPage />} />
        <Route path="car" element={<Car />} />
        <Route path="models" element={<Model />} />
        <Route path="test" element={<Test />} />
      </Route>
    </Routes>
  );
}

export default App;