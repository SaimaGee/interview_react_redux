import React from 'react';
import { Container } from '@material-ui/core';
import ItemTable from './components/ItemTable';

const App: React.FC = () => {
  return (
    <Container>
      <ItemTable />
    </Container>
  );
};

export default App;