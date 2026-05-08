const priorityOrder = {
  Placement: 3,
  Result: 2,
  Event: 1
};

const typeOptions = ['Placement', 'Result', 'Event'];

export const sortNotifications = (items) => {
  return items
    .slice()
    .sort((a, b) => {
      if (priorityOrder[b.type] !== priorityOrder[a.type]) {
        return priorityOrder[b.type] - priorityOrder[a.type];
      }
      return new Date(b.timestamp) - new Date(a.timestamp);
    });
};

export const buildNotification = (post, index) => {
  const type = typeOptions[index % typeOptions.length];
  const timestamp = new Date(Date.now() - index * 15 * 60 * 1000).toISOString();

  return {
    id: post.id,
    title: post.title.slice(0, 48),
    body: post.body.slice(0, 120),
    type,
    timestamp,
    read: index % 3 === 0,
    priority: priorityOrder[type] || 0
  };
};

export const fetchNotifications = async () => {
  const url = 'https://jsonplaceholder.typicode.com/posts?_limit=18';
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Notification API unavailable');
  }

  const data = await response.json();
  return sortNotifications(data.map(buildNotification));
};
