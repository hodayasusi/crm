import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
export default function HomePage() {
  const navigate = useNavigate();

  useEffect(() => {
    const user = authStore.user;
    if (user) {
      navigate('/search');
    } else {
      authStore.clear();
      sessionStorage.removeItem('pai_token');
      navigate('/SignIn');
    }
  }, [navigate]);

  return null;
}