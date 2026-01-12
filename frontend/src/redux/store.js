// import { configureStore } from "@reduxjs/toolkit";
// import { persistStore, persistReducer } from 'redux-persist';
// import storage from 'redux-persist/lib/storage';
// import authSlice from "./authslice"
// import recipeSlice from "./recipeSlice";

// const persistConfig = {
//   key: 'root',
//   storage,
// };
// const persistedReducer = persistReducer(persistConfig, authSlice,recipeSlice);

// const store = configureStore({
//       reducer: persistedReducer,
//     });
//     const persistor = persistStore(store);
//     export  {store , persistor}

import { configureStore } from "@reduxjs/toolkit";
    import authSlice from "./authslice"
import recipeSlice from "./recipeSlice";
const store = configureStore({
    reducer:{
        auth: authSlice,
        recipe: recipeSlice
    }
});

export default store