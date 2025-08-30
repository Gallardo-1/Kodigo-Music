
import { useState, useEffect } from 'react'


export default function Search({ query, setQuery }) {
  const [tracks, setTracks] = useState([])

  useEffect(() => {
    if (!query) return

    fetch(`http://localhost:3001/deezer?q=${query}`)
      .then(response => response.json())
      .then(data => setTracks(data.data))
      .catch(err => console.error('Error al buscar en Deezer:', err))
  }, [query])

  const [searchTerm, setSearchTerm] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    setQuery(searchTerm)}
    
    
  return (
    <div>

      <form onSubmit={handleSearch}>
         <input type="text" placeholder="Buscar canción o artista..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}/>
         <button type="submit">Buscar</button>
      </form>

      
      {tracks.map(track => (
        <div key={track.id}>
          <img src={track.album.cover} alt={track.title} width={100} />
          <h3>{track.title}</h3>
          <p>{track.artist.name}</p>
          <audio controls src={track.preview}></audio>
        </div>
      ))}

      

    </div>
    
    
  )
}


