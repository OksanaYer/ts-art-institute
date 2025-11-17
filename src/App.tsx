import { use, useState } from 'react'
import { useEffect } from 'react'
import { fetchArtworks } from './api/fetchArts'
import './App.css'
import { Header } from "./components/Header";
import { ArtworkList } from "./components/ArtworkList";

function App() {

  return (
    <>
       <div style={{ backgroundColor: "#f7f2fa", minHeight: "100vh" }}>
      <Header />
      <ArtworkList />
    </div>
    </>
  );
}

export default App;
