import { useEffect, useCallback, useRef } from 'react'
import { useData } from '../context/DataContext'
import { fetchISSPosition, fetchAstronauts, reverseGeocode } from '../api/issApi'
import { estimateSpeed } from '../utils/haversine'
import toast from 'react-hot-toast'

const POLL_INTERVAL = 15000

export function useISSData() {
  const { issData, issHistory, addIssPosition, setAstronauts, astronauts } = useData()
  const prevPosRef = useRef(null)
  const intervalRef = useRef(null)

  const fetchPosition = useCallback(async (showToast = false) => {
    try {
      const pos = await fetchISSPosition()

      let speed = pos.velocity // use API velocity by default
      if (prevPosRef.current) {
        const calculated = estimateSpeed(
          prevPosRef.current.latitude,
          prevPosRef.current.longitude,
          pos.latitude,
          pos.longitude,
          POLL_INTERVAL / 1000
        )
        // sanity check — ISS speed ~27600 km/h
        if (calculated > 100 && calculated < 50000) {
          speed = calculated
        }
      }

      const location = await reverseGeocode(pos.latitude, pos.longitude)
      const enriched = { ...pos, speed, location, fetchedAt: Date.now() }

      prevPosRef.current = pos
      addIssPosition(enriched)

      if (showToast) toast.success('ISS position updated')
    } catch (err) {
      if (showToast) toast.error('Failed to fetch ISS position')
      console.error('ISS fetch error:', err)
    }
  }, [addIssPosition])

  const fetchCrew = useCallback(async () => {
    try {
      const data = await fetchAstronauts()
      setAstronauts(data)
    } catch (err) {
      console.error('Astronaut fetch error:', err)
    }
  }, [setAstronauts])

  const manualRefresh = useCallback(() => {
    fetchPosition(true)
  }, [fetchPosition])

  useEffect(() => {
    fetchPosition()
    fetchCrew()
    intervalRef.current = setInterval(() => fetchPosition(), POLL_INTERVAL)
    return () => clearInterval(intervalRef.current)
  }, [fetchPosition, fetchCrew])

  return { issData, issHistory, astronauts, manualRefresh }
}
