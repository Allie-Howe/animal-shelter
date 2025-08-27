import { useEffect, useState } from 'react';
import { useAuthFetch } from '../useAuthenticatedFetch';
import { DataGrid } from '@mui/x-data-grid/DataGrid';
import { GridColDef } from '@mui/x-data-grid';
import { AnimalsToolbar } from './AnimalsToolbar';

const animalColumns: GridColDef<Animal>[] = [
  { field: 'imageUrl', headerName: 'Image URL', flex: 5 },
  { field: 'name', headerName: 'Name', flex: 10 },
  { field: 'description', headerName: 'Description', flex: 10 },
  { field: 'age', headerName: 'Age', flex: 5 },
  { field: 'species', headerName: 'Species', flex: 5 },
  { field: 'breed', headerName: 'Breed', flex: 5 },
  { field: 'color', headerName: 'Color', flex: 5 },
  { field: 'size', headerName: 'Size', flex: 5 },
  { field: 'weight', headerName: 'Weight', flex: 5 },
  { field: 'status', headerName: 'Status', flex: 5 },
];

// TODO: Add shared types for API responses
interface Animal {
    id: number;
    name: string;
    age?: number;
    species?: string;
    breed?: string;
    color: string;
    size: string;
    weight: number;
    description: string;
    status: string;
    imageUrl: string;
}

export const AnimalList = () => {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const { unAuthFetch } = useAuthFetch();

  useEffect(() => {
    unAuthFetch('animals').then(({data}) => setAnimals(data.animals)).catch(console.error);
  }, []);

  const [selectedRows, setSelectedRows] = useState<any[]>([]);

  return <DataGrid
    showToolbar
    checkboxSelection
    slots={{ toolbar: () => <AnimalsToolbar selectedRows={selectedRows} /> }}
    columns={animalColumns}
    rows={animals}
    onRowSelectionModelChange={(newSelection) => {
      const selectedIds = Array.from(newSelection.ids);
      setSelectedRows(selectedIds);
    }}
  />;
};
