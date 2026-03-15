import { useState } from 'react' 
function App() {
  
  const [ filmAdi ,setFilmAdi ] =
  useState (" ");
  const [tür ,setTür]=
  useState("Aksiyon");
  const [puan ,setPuan ]=
  useState ("5");
  const [durum, setDurum]=
  useState("İzlenecek");
  const[filmListesi, setFilmListesi]=
  useState ([]);
  const filmEkle =()=>{
if (filmAdi ==="")return;
const yeniFilm ={
  id: Date.now(),
  ad:filmAdi,
  tur:tür,
  puan:puan,
  durum:durum
  };
  setFilmListesi([...filmListesi,yeniFilm]);
  setFilmAdi("");

};
const toplamFilm = filmListesi.length;
const İzlenenSayisi=
filmListesi.filter(f => f.durum === "İzlendi").length;
const İzlenecekSayisi = toplamFilm - İzlenenSayisi;
 const filmSil =(id) => {
  const yeniListe=
  filmListesi.filter((film) => film.id !==id);
  setFilmListesi(yeniListe);
 };
 const filmGüncelle = id => {
  const guncelListe =
    filmListesi.map((film) => {
    if (film.id === id){
      return{
        ...film,
        durum: film.durum ===
        "İzlenecek" ? "İzlendi" :"İzlenecek"
      };
    }
    return film;
  });
  setFilmListesi(guncelListe);
};
  return (
    <div style={{
backgroundColor: 'faf5ff',
minHeight: '100vh',
display:'flex',
flexDirection:'column',
alignItems:'center',
padding:'60px',
fontFamily:'Georgia,serif',
color: '#4c1d95',
fontSize:'25px'
    }}>
      <div style={{ width:'100%', maxWidth:'1000px', }}></div>
      <h1 style={{ fontSize:'48px', textAlign:'center' , marginBottom: '30px'}}>CineTrack </h1>
      <div style={{
        display: 'flex',
        gap:'20px',
        marginBottom: '20px',
        background:'linear-gradient(135deg,#6b21a8,#a855f7)' ,
        padding:'15px',
        borderRadius:'12px',
        color: 'white',
        fontSize:'25px',
        boxShadow: '0 4px 15px rgba(107, 33,168,0.3)'
      }}>
      <div><strong>Toplam:</strong>{toplamFilm}</div>
     <div> <strong>İzlendi:</strong>{İzlenenSayisi}</div>
     <div><strong>İzlenecek:</strong>{İzlenecekSayisi}</div>
      </div>
      
      <input
      placeholder = "Film adi giriniz..."
      value ={filmAdi}
      onChange={ (e) =>
        setFilmAdi(e.target.value)}
        />
        <p>Eklenen Film: {filmAdi}</p>
<label>Film Türü: </label>
<select value={tür} onChange= { (e) =>
  setTür (e.target.value)}>
    <option value="Aksiyon">Aksiyon</option>
  <option value ="Dram">Dram</option>
  <option value ="Komedi">Komedi</option>
  <option value = "Bilim Kurgu">Bilim Kurgu</option>
  <option value= "Romantik">Romantik</option>
  <option value="Animasyon">Animasyon</option>
  <option value="Korku">Korku</option>
  </select>
  <p>Seçilen Tür: {tür} </p>
<div style = {{marginTop: '10px'}}></div>
      <label>Puan (1-10): </label>
      <input 
      type="number"
      min="1"
      max="10"
      value={puan}
      onChange={(e)=> 
        setPuan(e.target.value)}
/>
<label> Durum </label>
<select value={durum}
onChange= {(e)=>
  setDurum(e.target.value)
}>
  <option value ="İzlenecek">İzlenecek</option>
  <option value = "İzlendi">İzlendi</option>
  </select> 
 <button onClick={filmEkle} 
 style={{marginTop: '20px',padding: '10px'}}>
  Listeye Ekle
 </button>
 <hr />
 <h2>Film Arşivim</h2>
      <ul>
        {filmListesi.map((film) => (
          <li key={film.id} style={{ marginBottom: '20x',
fontSize:'20px',
display:'flex',
alignItems:'center',
flexWrap:'wrap',
           }}>
            <strong>{film.ad}</strong> | {film.tur} | Puan: {film.puan} | {film.durum}
            
            <button 
              onClick={() => filmGüncelle(film.id)}
              style={{
                marginLeft: '15px',
                backgroundColor: '#6366f1',
                color: 'white',
                border: 'none',
                padding: '5px 10px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '20px'
              }}
            >
              Güncelle 🛠
            
            </button>

            <button 
              onClick={() => filmSil(film.id)}
              style={{
                marginLeft: '15px',
                backgroundColor: '#7c3aed',
                color: 'white',
                border: 'none',
                padding: '5px 10px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '20px'
              }}
            >
              Sil🗑️
            </button>
          </li>
        ))}
      </ul>
      
    </div>
  );
} 


export default App;