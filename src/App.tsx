import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import CareerReport from './pages/CareerReport';
import SalaryReport from './pages/SalaryReport';
import StateIntelligence from './pages/StateIntelligence';
import CityComparison from './pages/CityComparison';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/career/:id" element={<CareerReport />} />
          <Route path="/salary/:id" element={<SalaryReport />} />
          <Route path="/state/:state" element={<StateIntelligence />} />
          <Route path="/city/:city" element={<CityComparison />} />
        </Routes>
      </Layout>
    </Router>
  );
}
