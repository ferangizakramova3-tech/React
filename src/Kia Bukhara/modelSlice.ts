import { createSlice } from "@reduxjs/toolkit";

export type Complectation = {
  id: string;
  name: string;
  description: string;
  price: string;
};

export type Feature = {
  id: string;
  title: string;
  description: string;
  img: string;
};

export type ModelItem = {
  id: string;
  name: string;
  category: string;
  img: string;
  bigimg: string;
  money: string;
  complectations: Complectation[];
  features: Feature[];
};

type ModelState = {
  models: ModelItem[];
  name: string;
  category: string;
  img: string;
  bigimg: string;
  money: string;

  complectations: Complectation[];
  complectName: string;
  complectDescription: string;
  complectPrice: string;

  editId: string;
};

const initialState: ModelState = {
  models: [],
  name: "",
  category: "",
  img: "",
  bigimg: "",
  money: "",

  complectations: [],
  complectName: "Comfort",
  complectDescription: "",
  complectPrice: "",

  editId: "",
};

const modelSlice = createSlice({
  name: "model",
  initialState,
  reducers: {
    setModels: (state, action) => {
      state.models = action.payload;
    },

    setModelName: (state, action) => {
      state.name = action.payload;
    },

    setModelCategory: (state, action) => {
      state.category = action.payload;
    },

    setModelImg: (state, action) => {
      state.img = action.payload;
    },

    setModelBigImg: (state, action) => {
      state.bigimg = action.payload;
    },

    setModelMoney: (state, action) => {
      state.money = action.payload;
    },

    setComplectName: (state, action) => {
      state.complectName = action.payload;
    },

    setComplectDescription: (state, action) => {
      state.complectDescription = action.payload;
    },

    setComplectPrice: (state, action) => {
      state.complectPrice = action.payload;
    },

    addComplectation: (state) => {
      if (!state.complectName || !state.complectPrice) return;

      state.complectations.push({
        id: Date.now().toString(),
        name: state.complectName,
        description: state.complectDescription,
        price: state.complectPrice,
      });

      state.complectName = "Comfort";
      state.complectDescription = "";
      state.complectPrice = "";
    },

    deleteComplectation: (state, action) => {
      state.complectations = state.complectations.filter(
        (item) => item.id !== action.payload
      );
    },

    addModel: (state, action) => {
      state.models.push(action.payload);
    },

    clearModel: (state) => {
      state.name = "";
      state.category = "";
      state.img = "";
      state.bigimg = "";
      state.money = "";
      state.complectations = [];
      state.complectName = "Comfort";
      state.complectDescription = "";
      state.complectPrice = "";
      state.editId = "";
    },

    deleteModel: (state, action) => {
      state.models = state.models.filter((item) => item.id !== action.payload);
    },
  },
});

export const {
  setModels,
  setModelName,
  setModelCategory,
  setModelImg,
  setModelBigImg,
  setModelMoney,
  setComplectName,
  setComplectDescription,
  setComplectPrice,
  addComplectation,
  deleteComplectation,
  addModel,
  clearModel,
  deleteModel,
} = modelSlice.actions;

export default modelSlice.reducer;