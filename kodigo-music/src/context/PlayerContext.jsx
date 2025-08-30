import { createContext, useContext, useReducer } from 'react'

const PlayerContext = createContext()

const initialState = { current: null }

function reducer(state, action) {
  switch (action.type) {
    case 'SET_TRACK':
      return { ...state, current: action.payload }
    default:
      return state
  }
}

export function PlayerProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <PlayerContext.Provider value={{ state, dispatch }}>
      {children}
    </PlayerContext.Provider>
  )
}

export function usePlayer() {
  return useContext(PlayerContext)
}
