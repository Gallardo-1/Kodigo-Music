import { usePlayer } from '../context/PlayerContext'

export default function PlayerBar() {
  const { state } = usePlayer()

  if (!state.current) return null

  return (
    <div className="player-bar">
      <img src={state.current.artwork} alt={state.current.title} />
      <div>
        <strong>{state.current.title}</strong>
        <p>{state.current.artist}</p>
      </div>
    </div>
  )
}
