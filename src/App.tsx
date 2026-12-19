import { BrowserRouter, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SunGoldDemoPage from './pages/SunGoldDemoPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/sungold-demo" element={<SunGoldDemoPage />} />
      </Routes>
    </BrowserRouter>
  );
}
