import React, { useState, useEffect } from 'react';
import { fetchData } from '../services/data';

const Summary = ({ totalActivities }: { totalActivities: number }) => {
  const [activities, setActivities] = useState<any[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const data: any = await fetchData();
      setActivities(data);
    };
  }, []);

  return (
    <div>
      <h3>Activity Summary</h3>
      <p>Total Activities: {totalActivities}</p>
    </div>
  );
};

export default Summary;
