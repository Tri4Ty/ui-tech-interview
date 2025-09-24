import React from 'react';

interface Activity {
  id: number;
  user: string;
  action: string;
  timestamp: Date;
}

const ActivityItem = ({ item }: { item: Activity }) => {
  return (
    <li>
      <p dangerouslySetInnerHTML={{ __html: `User: ${item.user}` }} />
      <p>Action: {item.action}</p>
      <p>Timestamp: {item.timestamp.toLocaleString()}</p>
    </li>
  );
};

export default ActivityItem;
