import React from 'react';
import { Container } from '@mui/material';
import ActivityFeed from './ActivityFeed';
import FilterControls from './FilterControls';
import Summary from './Summary';
import UserProfile from './UserProfile';

const MainContent: React.FC = () => {
  const totalActivities = 0; // This will be a placeholder for now

  return (
    <Container sx={{ mt: 4 }}>
      <UserProfile />
      <FilterControls />
      <Summary totalActivities={totalActivities} />
      <ActivityFeed />
    </Container>
  );
};

export default MainContent;
