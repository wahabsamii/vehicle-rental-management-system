import { configureStore, combineReducers } from '@reduxjs/toolkit';
import userReducer from './user/userSlice';
// import likeReducer from './like/likeSlice'
// import cartReducer from './cart/cartSlice'
// import productReducer from './product/productSlice'
// import themeReducer from './theme/themeSlice'
import { persistReducer, persistStore } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

const rootReducer = combineReducers({
  user: userReducer,
//   like: likeReducer,
//   cart: cartReducer,
//   product: productReducer
//   theme: themeReducer
});

const persistConfig = {
  key: 'root',
  storage,
  version: 1,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});

export const persistor = persistStore(store);
