import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface RouteGuardProps {
  children: React.ReactNode;
}

const RouteGuard = ({ children }: RouteGuardProps) => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    
    if (!token) {
      navigate('/');
      return;
    }

    try {
      // Basic JWT validation (check if token is properly formatted)
      const parts = token.split('.');
      if (parts.length !== 3) {
        throw new Error('Invalid token format');
      }

      // Decode the payload to check expiration (without verification for simplicity)
      const payload = JSON.parse(atob(parts[1]));
      const currentTime = Date.now() / 1000;
      
      if (payload.exp < currentTime) {
        throw new Error('Token expired');
      }
    } catch (error) {
      console.error('Token validation error:', error);
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      navigate('/');
    }
  }, [navigate]);

  return <>{children}</>;
};

export default RouteGuard;