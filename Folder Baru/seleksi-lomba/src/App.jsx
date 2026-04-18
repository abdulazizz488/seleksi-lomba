import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const calonPeserta = [
{ nama: 'Tariq', nilaiUjian: 85 },
{ nama: 'Ziyad', nilaiUjian: 60 },
{ nama: 'Aisyah', nilaiUjian: 92 },
{ nama: 'Fulan', nilaiUjian: 70 },
{ nama: 'Khadijah', nilaiUjian: 88 }
];

const pesertaLolos = calonPeserta.filter(
  peserta => peserta.nilaiUjian >= 80,
);
console.log("tugas 1", pesertaLolos);

const daftarNamalolos = pesertaLolos.map(
  peserta => peserta.nama
);
console.log("tugas 2", daftarNamalolos)
  return (
    <>
      <div>Tugas Hari Jum'at</div>

        <h2>Peserta Lolos</h2>
      <ul>
        {pesertaLolos.map((peserta, index) => (
            <li>{peserta.nama} - {peserta.nilaiUjian}</li>
        ))}
      </ul>
      

        <h2>Daftar Nama</h2>
      <ul>
        {daftarNamalolos.map((nama, index) => (
          <li>{nama}</li>
        ))}
      </ul>
    </>
  )
}

export default App
