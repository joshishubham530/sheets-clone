import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';
import AuthPage from '@/pages/AuthPage';
import Dashboard from '@/pages/Dashboard';
import SheetPage from '@/pages/SheetPage';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { token } = useAuthStore();
  if (!token) return <Navigate to="/auth" replace />;
  return <>{children}</>;
};

const protectedRoutes = [
  { path: '/', element: <Dashboard /> },
  { path: '/dashboard', element: <Dashboard /> },
  { path: '/sheet/:id', element: <SheetPage /> },
];

function App() {
  return (
    <div className="app-container">
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        {protectedRoutes.map(({ path, element }) => (
          <Route key={path} path={path} element={<ProtectedRoute>{element}</ProtectedRoute>} />
        ))}
      </Routes>
    </div>
  );
}

export default App;
