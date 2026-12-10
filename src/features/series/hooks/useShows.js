import { useEffect, useState } from 'react'
import { fetchShows } from '../api/fetchShows.js'

const loadingState = { status: 'loading', shows: [] }

export function useShows() {
  const [state, setState] = useState(loadingState)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    fetchShows(controller.signal)
      .then((shows) => {
        if (!controller.signal.aborted) {
          setState({ status: 'success', shows })
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setState({ status: 'error', shows: [] })
        }
      })

    return () => controller.abort()
  }, [attempt])

  function retry() {
    setState(loadingState)
    setAttempt((previous) => previous + 1)
  }

  return { ...state, retry }
}
