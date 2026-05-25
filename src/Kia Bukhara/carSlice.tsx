import { createSlice } from "@reduxjs/toolkit";

type CarType = "range" | "engine";

export type CarItem = {
  id: string;
  carName: string;
  firstPay: string;
  monthPay: string;
  sec: string;
  img: string;
  type: CarType;
  driv: string;
  range?: string;
  engine?: string;
};

type CarState = {
  cars: CarItem[];
  carName: string;
  firstPay: string;
  monthPay: string;
  sec: string;
  img: string;
  type: CarType;
  driv: string;
  range: string;
  engine: string;
  editId: string;
};

const initialState: CarState = {
  cars: [],
  carName: "",
  firstPay: "",
  monthPay: "",
  sec: "",
  img: "",
  type: "range",
  driv: "AWD",
  range: "",
  engine: "",
  editId: "",
};

const carSlice = createSlice({
  name: "car",
  initialState,
  reducers: {
    setCars: (state, action) => {
      state.cars = action.payload;
    },
    setCarName: (state, action) => {
      state.carName = action.payload;
    },
    setCarFirstPay: (state, action) => {
      state.firstPay = action.payload;
    },
    setCarMonthPay: (state, action) => {
      state.monthPay = action.payload;
    },
    setCarSec: (state, action) => {
      state.sec = action.payload;
    },
    setCarImg: (state, action) => {
      state.img = action.payload;
    },
    setCarType: (state, action) => {
      state.type = action.payload;
    },
    setCarDriv: (state, action) => {
      state.driv = action.payload;
    },
    setCarRange: (state, action) => {
      state.range = action.payload;
    },
    setCarEngine: (state, action) => {
      state.engine = action.payload;
    },
    addCar: (state, action) => {
      state.cars.push(action.payload);
    },
    clearCar: (state) => {
      state.carName = "";
      state.firstPay = "";
      state.monthPay = "";
      state.sec = "";
      state.img = "";
      state.type = "range";
      state.driv = "AWD";
      state.range = "";
      state.engine = "";
      state.editId = "";
    },
  },
});

export const {
  setCars,
  setCarName,
  setCarFirstPay,
  setCarMonthPay,
  setCarSec,
  setCarImg,
  setCarType,
  setCarDriv,
  setCarRange,
  setCarEngine,
  addCar,
  clearCar,
} = carSlice.actions;

export default carSlice.reducer;