import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const movies = [
  { title: 'Past Lives', year: '2023', genre: 'Romance / Drama', runtime: '1h 45m', score: '9.2', image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=700&q=85' },
  { title: 'The Grand Budapest Hotel', year: '2014', genre: 'Comedy / Adventure', runtime: '1h 40m', score: '8.8', image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=700&q=85' },
  { title: 'Aftersun', year: '2022', genre: 'Coming of age', runtime: '1h 42m', score: '9.0', image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=700&q=85' },
  { title: 'Perfect Days', year: '2023', genre: 'Slice of life', runtime: '2h 4m', score: '8.9', image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=700&q=85' }
]

const songs = [
  ['Sweet Disposition', 'The Temper Trap', '4:06', 'Indie'],
  ['Bags', 'Clairo', '4:21', 'Dream pop'],
  ['Space Song', 'Beach House', '5:20', 'Dream pop'],
  ['Sunset Lover', 'Petit Biscuit', '3:58', 'Electronic'],
  ['Pink + White', 'Frank Ocean', '3:05', 'R&B']
]

function App() {
  return <main>
    <nav>
      <a className="brand" href="#top"><span className="brand-mark">R</span> Reel <i>&</i> Rhythm</a>
      <div className="nav-links"><a href="#movies">Movies</a><a href="#songs">Songs</a><button className="add-button">+ Add to library</button></div>
    </nav>

    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">MY PERSONAL ARCHIVE <span></span> JULY 2026</p>
        <h1>Stories that stay.<br/><em>Sounds that linger.</em></h1>
        <p className="intro">A small, growing collection of films to get lost in and songs to come back to.</p>
        <div className="stats"><div><strong>24</strong><small>films saved</small></div><div><strong>86</strong><small>songs saved</small></div><div><strong>12</strong><small>moods collected</small></div></div>
      </div>
      <div className="hero-art" aria-label="abstract warm sunset artwork"><div className="sun"></div><div className="arch arch-one"></div><div className="arch arch-two"></div><p>GOOD<br/>THINGS<br/>TAKE TIME</p></div>
    </section>

    <section className="playlist-section" id="movies">
      <div className="section-heading"><div><p className="eyebrow">ON THE SCREEN</p><h2>Movie shelf <span>04</span></h2></div><a href="#movies">View all <b>→</b></a></div>
      <div className="movie-grid">{movies.map((movie, index) => <article className="movie-card" key={movie.title}>
        <div className="poster"><img src={movie.image} alt=""/><span className="poster-number">0{index + 1}</span><button aria-label={`Save ${movie.title}`}>♡</button></div>
        <div className="movie-info"><div><h3>{movie.title}</h3><p>{movie.year} · {movie.genre}</p></div><span>{movie.score}</span></div><div className="movie-meta"><span>{movie.runtime}</span><span>★ Personal pick</span></div>
      </article>)}</div>
    </section>

    <section className="music-section" id="songs">
      <div className="section-heading"><div><p className="eyebrow">IN MY EARS</p><h2>Soundtrack <span>05</span></h2></div><a href="#songs">Open playlist <b>→</b></a></div>
      <div className="music-layout"><div className="album-art"><div className="vinyl"></div><div className="album-label">slow<br/><i>mornings</i><small>a playlist for soft starts</small></div></div>
      <div className="song-list">{songs.map(([title, artist, length, mood], index) => <div className={'track ' + (index === 0 ? 'active' : '')} key={title}><span className="track-number">0{index + 1}</span><button className="play" aria-label={`Play ${title}`}>{index === 0 ? 'Ⅱ' : '▶'}</button><div><h3>{title}</h3><p>{artist}</p></div><span className="mood">{mood}</span><time>{length}</time><button className="more" aria-label="More options">•••</button></div>)}</div></div>
    </section>

    <footer><span>© 2026 REEL & RHYTHM</span><span>made with a little feeling</span></footer>
  </main>
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
