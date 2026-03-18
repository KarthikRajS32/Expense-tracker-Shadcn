import React from 'react';
import FunctionalDashboard from './FunctionalDashboard';

const Dashboard = ({ user, onLogout }) => {
  return (
    <FunctionalDashboard 
      user={user} 
      onLogout={onLogout} 
    />
  );
};

export default Dashboard;