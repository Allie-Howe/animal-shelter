import { useAuth } from '../context/AuthContext';
import { AnimalsToolbar } from '../components/AnimalsToolbar';
import { AnimalList } from '../components/AnimalList';

function HomePage() {
  const { isAuthenticated } = useAuth();

  return <>
    <p>Welcome! {isAuthenticated ? 'You are logged in.' : 'Please log in or register.'}</p>
    {isAuthenticated && <AnimalsToolbar />}
    <AnimalList />
  </>
}

export default HomePage;
