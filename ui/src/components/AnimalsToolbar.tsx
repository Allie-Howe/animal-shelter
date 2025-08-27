import { useCallback } from 'react';
import { useAuthFetch } from '../useAuthenticatedFetch';
import Icon from '@mdi/react';
import { mdiPlus } from '@mdi/js';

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

  return <div className='px-2 flex gap-4 justify-end'>
    <button onClick={addAnimal} className='cursor-pointer'><Icon size={1} path={mdiPlus}/></button>
    <button>Remove Animal</button>
  </div>;
};
