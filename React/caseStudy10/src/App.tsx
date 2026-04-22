import { lazy, Suspense } from 'react';
import { debounce } from 'lodash';
import moment from 'moment';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

const AdminPanel = lazy(() => import('./components/AdminPanel.tsx'));

function App() {
  const handleClick = debounce(() => alert(moment().format()), 300);

  return (
    <Router>
      <div style={{ padding: '20px' }}>
        <h1>ShopEase Demo</h1>
        <button onClick={handleClick}>Show Current Time</button>
        <nav style={{ marginTop: 20 }}>
          <Link to="/admin">Admin Panel</Link>
        </nav>

        <Suspense fallback={<div>Loading Admin Panel...</div>}>
          <Routes>
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
