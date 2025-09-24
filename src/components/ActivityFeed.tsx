import React, { useState } from 'react';
import { fetchData } from '../services/data';
import ActivityItem from './ActivityItem';

const ActivityFeed = () => {
  const [activities, setActivities] = useState([]);

  return (
    <div>
      <h2>Activity Feed</h2>
      <ul>
        {activities.map((activity, index) => (
          <ActivityItem key={index} item={activity} />
        ))}
      </ul>
    </div>
  );
};

export default ActivityFeed;
