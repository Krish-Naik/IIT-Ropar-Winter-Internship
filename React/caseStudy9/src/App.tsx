import { Suspense, lazy, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ErrorBoundary from './ErrorBoundary';

const VideoLecture = lazy(() => import('./routes/VideoLecture'));
const Forum = lazy(() => import('./routes/Forum'));
const AdminPanel = lazy(() => import('./components/AdminPanel'));
const ProfileSettings = lazy(() => import('./components/ProfileSettings'));

export default function App() {
  const [showProfile, setShowProfile] = useState(false);

  return (
    <Router>
      <nav style={{ padding: '10px', marginBottom: '20px' }}>
        <Link to="/lecture/1" style={{ marginRight: '10px' }}>Video Lecture</Link>
        <Link to="/forum" style={{ marginRight: '10px' }}>Forum</Link>
        <Link to="/admin" style={{ marginRight: '10px' }}>Admin Panel</Link>
        <button onClick={() => setShowProfile((prev) => !prev)}>
          {showProfile ? 'Hide Settings' : 'Show Settings'}
        </button>
      </nav>

      {showProfile && (
        <ErrorBoundary>
          <Suspense
            fallback={
              <div style={{ padding: 20, textAlign: 'center' }}>
                <div className="spinner"></div>
                <div>Loading Profile Settings...</div>
              </div>
            }
          >
            <ProfileSettings />
          </Suspense>
        </ErrorBoundary>
      )}

      <ErrorBoundary>
        <Suspense fallback={<div>Loading page...</div>}>
          <Routes>
            <Route path="/lecture/:id" element={<VideoLecture />} />
            <Route path="/forum" element={<Forum />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </Router>
  );
}
