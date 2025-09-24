export const mockData = [
  {
    id: 1,
    user: 'Alice',
    action: 'logged in',
    timestamp: new Date(Date.now() - 50000),
  },
  {
    id: 2,
    user: 'Bob',
    action: 'updated profile',
    timestamp: new Date(Date.now() - 120000),
  },
  {
    id: 3,
    user: 'Charlie',
    action: 'posted a comment',
    timestamp: new Date(Date.now() - 180000),
  },
  {
    id: 4,
    user: 'David',
    action: 'logged out',
    timestamp: new Date(Date.now() - 240000),
  },
  {
    id: 5,
    user: 'Eve',
    action: 'uploaded a file',
    timestamp: new Date(Date.now() - 300000),
  },
  {
    id: 6,
    user: '<script>alert("XSS Vulnerability!")</script>',
    action: 'attempted a hack',
    timestamp: new Date(Date.now() - 360000),
  },
];

export const fetchData = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockData);
    }, 1000);
  });
};
