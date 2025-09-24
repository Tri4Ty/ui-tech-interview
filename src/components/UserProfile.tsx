import React, { useState, useEffect } from 'react';
import { fetchData } from '../services/data';

interface User {
  id: number;
  user: string;
  action: string;
  timestamp: Date;
}

const UserProfile = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const loadData = async () => {
      const data: any = await fetchData();
      // Simulate a second, slower API call
      setTimeout(() => {
        setUser(data[0]);
      }, 2000);
    };
    loadData();
  }, []);

  if (!user) {
    return <div>Loading profile...</div>;
  }

  return (
    <div>
      <h3>User Profile</h3>
      <p>Name: {user.user}</p>
    </div>
  );
};

export default UserProfile;
