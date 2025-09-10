import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CatPage from "./CatPage";
import Homepage from "./Homepage";
const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/cat/:name" element={<CatPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
