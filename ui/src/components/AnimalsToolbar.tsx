import { useCallback } from 'react';
import { useAuthFetch } from '../useAuthenticatedFetch';
import Icon from '@mdi/react';
import { mdiMinus, mdiPlus } from '@mdi/js';

interface AnimalsToolbarProps {
  selectedRows: any[];
}
export const AnimalsToolbar = ({selectedRows}: AnimalsToolbarProps) => {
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

  const removeAnimal = useCallback(async () => {
    await unAuthFetch(`animals/${selectedRows[0]}`, {
      method: 'DELETE',
    });
  }, [selectedRows]);

  return <div className='px-2 flex gap-4 justify-end'>
    {!!selectedRows.length && <button onClick={removeAnimal} className='cursor-pointer'><Icon color='red' size={1} path={mdiMinus}/></button>}
    <button onClick={addAnimal} className='cursor-pointer'><Icon size={1} path={mdiPlus}/></button>
  </div>;
};
