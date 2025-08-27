import { useState, useEffect, useCallback } from 'react';
import reactLogo from '../assets/react.svg';
import viteLogo from '/vite.svg';
import { useAuth } from '../context/AuthContext';
import { useAuthFetch } from '../useAuthenticatedFetch';

function HomePage() {
  const [message, setMessage] = useState('');
  const { isAuthenticated } = useAuth();
  const { unAuthFetch } = useAuthFetch();

  useEffect(() => {
    unAuthFetch('hello').then(({data}) => setMessage(data?.message));
  }, []);

  useEffect(() => {
    unAuthFetch('animals').then(console.log).catch(console.error);
  }, []);

  const addAnimal = useCallback(async () => {
    await unAuthFetch('animals', {
      method: 'POST',
      body: JSON.stringify({
        name: 'New Animal',
        age: 2,
        species: 'Dog',
        breed: 'Labrador',
        color: 'Yellow',
        size: 'Medium',
        weight: 30,
        description: 'A friendly dog',
        status: 'available',
        imageUrl: 'http://example.com/dog.jpg',
      }),
    });
  }, []);

  return (
    <>
      <div>
        <a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <p>Welcome! {isAuthenticated ? 'You are logged in.' : 'Please log in or register.'}</p>
      <div className="card">
        <button onClick={addAnimal}>
          Add animal
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR (though page structure changed)
        </p>
        <p>Message from API: {message}</p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default HomePage;
