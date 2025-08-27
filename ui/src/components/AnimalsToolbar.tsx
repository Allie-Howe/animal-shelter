import { useCallback } from 'react';
import { useAuthFetch } from '../useAuthenticatedFetch';

export const AnimalsToolbar = () => {
  const { unAuthFetch } = useAuthFetch();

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

  return <div>
    <button onClick={addAnimal}>Add Animal</button>
    <button>Remove Animal</button>
  </div>;
};
