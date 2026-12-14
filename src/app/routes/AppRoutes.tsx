import { Routes, Route } from 'react-router'
import Home from '../../components/Home'
import Movies from '../../components/Movies'
import Events from '../../components/Events'
import Venues from '../../components/Venues'
import Offers from '../../components/Offers'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movies" element={<Movies />} />
      <Route path="/venues" element={<Venues />} />
      <Route path="/events" element={<Events />} />
      <Route path="/offers" element={<Offers />} />
    </Routes>
  )
}

export default AppRoutes