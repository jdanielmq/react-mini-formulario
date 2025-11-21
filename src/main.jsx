import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import {QueryClient, QueryClientProvider } from "react-query"
import { Home } from './componentes/Home.jsx'
import { Producto } from "./componentes/Producto.jsx";
import { Balance } from "./componentes/Balance.jsx";
import "./index.css";

const queryCient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
      <QueryClientProvider client={queryCient}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home></Home>}>
              <Route index element={<h2>Home Principal</h2>}></Route>
              <Route path='/productos' element={<Producto></Producto>}></Route>
              <Route path='/balance' element={<Balance></Balance>}></Route>
              <Route path='*' element={<h2>Ruta No valida.</h2>}></Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
  </StrictMode>
);
