import React, { useState } from "react";
import './App.css'

const API = "https://saavn.dev/api/search/songs?query=";

export default function App() {
  const [query, setQuery] = useState("");
  const [songs, setSongs] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    const res = await fetch(API + encodeURIComponent(query));
    const info = await res.json();
    setSongs(info.data.results || []);
  };

  const DownloadSong = async (song) => {
    try {
      const fileName = `${song.name.replace(/&quot;/g,'')} - ${song.artists?.primary?.[0]?.name || 'Unknown'}.m4a`;
      
      const response = await fetch(song.downloadUrl?.[4]?.url);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
      window.open(song.downloadUrl?.[4]?.url, '_blank');
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <form onSubmit={handleSubmit}>
        <label htmlFor="search">Search here</label>
        <input
          type="text"
          id="search"
          placeholder="search music"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          
        />
        <button type="submit">Search</button>
      </form>

      <div id="main" style={{ marginTop: "20px" }}>
        {songs.map((song, i) => {

          return (
            <div className="tot">
              <div className="parent" key={i} style={{ marginBottom: "20px" }}>
            <div className="child">
              <img
              src={song.image?.[2]?.url}
              alt={song.name.replace(/&quot;/g,'')}
              
            />
            </div>
            <div className="child2">
              <div><strong>Song:</strong> {song.name.replace(/&quot;/g,'')}</div>
            <div><strong>Artist:</strong> {song.artists?.primary?.[0]?.name}</div>
            <div><strong>Language:</strong> {song.language}</div>
            <audio className="play" controls src={song.downloadUrl?.[4]?.url}></audio>
            <div>
              <a className="dnl" onClick={()=>DownloadSong(song)}>
                Download
              </a>
            </div>

            </div>
            

            
          </div>
            </div>
          
          
        )
        }
        
        )}
      </div>
    </div>
  );
}
