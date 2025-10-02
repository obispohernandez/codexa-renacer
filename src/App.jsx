// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';


// Importa las vistas esenciales
import Prologue from './pages/Prologue';
import Home from './pages/Home';
import Creator from './pages/Creator';
import CollabSpace from './pages/CollabSpace';
import Settings from './pages/Settings';
import Access from './pages/Access';
import Showcase from './pages/Showcase';
import Timeline from './pages/Timeline';
import Celebration from './pages/celebration/Celebration';
import Manifesto from './pages/Manifesto';
import Remember from './pages/Remember';
import Dream from './pages/Dream';
import Awaken from './pages/Awaken';
import Germina from './pages/Germina';
import Florece from './pages/Florece';
import Jardin from './pages/Jardin';
import Canta from './pages/Canta';
import Eco from './pages/Eco';
import Archivo from './pages/Archivo';
import Cronica from './pages/Cronica';
import Legado from './pages/Legado';
import Renacer from './pages/Renacer';
import Ritmo from './pages/Ritmo';
import Pulso from './pages/Pulso';
import Ritual from './pages/Ritual';
import Rituales from './pages/Rituales';
import RitmoVivo from './pages/RitmoVivo';
import PulsoVivo from './pages/PulsoVivo';
import CantoVivo from './pages/CantoVivo';
import PoemaSemanal from './pages/PoemaSemanal';
import LegadoVivo from './pages/LegadoVivo';
import RenacerVivo from './pages/RenacerVivo';
import EcoVivo from './pages/EcoVivo';
import CronicaViva from './pages/CronicaViva';
import Constelacion from './pages/Constelacion';
import Origen from './pages/Origen';
import Raiz from './pages/Raiz';
import Semilla from './pages/Semilla';
import Germinacion from './pages/Germinacion';
import Floracion from './pages/Floracion';
import Cosecha from './pages/Cosecha';
import LegadoFinal from './pages/LegadoFinal';
import ProyectoVivo from './pages/ProyectoVivo';
import ProyectoNuevo from './pages/ProyectoNuevo';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Prologue />} />
      <Route path="/home" element={<Home />} />
      <Route path="/creator" element={<Creator />} />
      <Route path="/collab" element={<CollabSpace />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/access" element={<Access />} />
      <Route path="/showcase" element={<Showcase />} />
      <Route path="/timeline" element={<Timeline />} />
      <Route path="/celebration" element={<Celebration />} />
      <Route path="/manifesto" element={<Manifesto />} />
      <Route path="/remember" element={<Remember />} />
      <Route path="/dream" element={<Dream />} />
      <Route path="/awaken" element={<Awaken />} />
      <Route path="/germina" element={<Germina />} />
      <Route path="/florece" element={<Florece />} />
      <Route path="/jardin" element={<Jardin />} />
      <Route path="/canta" element={<Canta />} />
      <Route path="/eco" element={<Eco />} />
      <Route path="/archivo" element={<Archivo />} />
      <Route path="/cronica" element={<Cronica />} />
      <Route path="/legado" element={<Legado />} />
      <Route path="/renacer" element={<Renacer />} />
      <Route path="/ritmo" element={<Ritmo />} />
      <Route path="/pulso" element={<Pulso />} />
      <Route path="/ritual" element={<Ritual />} />
      <Route path="/rituales" element={<Rituales />} />
      <Route path="/ritmo-vivo" element={<RitmoVivo />} />
      <Route path="/pulso-vivo" element={<PulsoVivo />} />
      <Route path="/canto-vivo" element={<CantoVivo />} />
      <Route path="/poema-semanal" element={<PoemaSemanal />} />
      <Route path="/legado-vivo" element={<LegadoVivo />} />
      <Route path="/renacer-vivo" element={<RenacerVivo />} />
      <Route path="/eco-vivo" element={<EcoVivo />} />
      <Route path="/cronica-viva" element={<CronicaViva />} />
      <Route path="/constelacion" element={<Constelacion />} />
      <Route path="/origen" element={<Origen />} />
      <Route path="/raiz" element={<Raiz />} />
      <Route path="/semilla" element={<Semilla />} />
      <Route path="/germinacion" element={<Germinacion />} />
      <Route path="/floracion" element={<Floracion />} />
      <Route path="/cosecha" element={<Cosecha />} />
      <Route path="/legado-final" element={<LegadoFinal />} />
      <Route path="/proyecto-vivo" element={<ProyectoVivo />} />
      <Route path="/proyecto-nuevo" element={<ProyectoNuevo />} />
    </Routes>
  );
}