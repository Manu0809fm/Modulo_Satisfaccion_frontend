import React from "react";

// Importación compatible con CommonJS
import ReactRouterDomPkg from "react-router-dom";
const { BrowserRouter, Routes, Route, Navigate } = ReactRouterDomPkg;

import EncuestasList from "./components/evaluacion/satisfaccion/Admin/encuestas/EncuestasList";
import NewEncuesta from "./components/evaluacion/satisfaccion/Admin/encuestas/new";
import EncuestaDetalle from "./components/evaluacion/satisfaccion/Admin/encuestas/EncuestaDetalle";
import Edit from "./components/evaluacion/satisfaccion/Admin/encuestas/Edit";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/evaluacion/satisfaccion/admin/encuestas" element={<EncuestasList />} />
        <Route path="/evaluacion/satisfaccion/admin/encuestas/new" element={<NewEncuesta />} />
        <Route path="/evaluacion/satisfaccion/admin/encuestas/:surveyId" element={<EncuestaDetalle />} />
        <Route path="/evaluacion/satisfaccion/admin/encuestas/:surveyId/responder" element={<EncuestaResponder />} />
        <Route path="/evaluacion/satisfaccion/admin/encuestas/:surveyId/edit" element={<Edit />} />
        <Route path="*" element={<Navigate to="/evaluacion/satisfaccion/admin/encuestas" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
