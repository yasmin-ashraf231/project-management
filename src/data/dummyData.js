export const dummyProjects = [
  { id: 1, title: 'Website Redesign', description: 'Overhaul corporate site', manager: 'Alice', status: 'In Progress', progress: 65, color: '#2563eb' },
  { id: 2, title: 'Mobile App V2', description: 'React Native migration', manager: 'Bob', status: 'Planning', progress: 10, color: '#9333ea' },
  { id: 3, title: 'Marketing Campaign', description: 'Q3 Social Media push', manager: 'Charlie', status: 'Completed', progress: 100, color: '#16a34a' },
];

export const dummyTasks = [
  { id: 101, title: 'Design Homepage UI', status: 'In Progress', priority: 'High', assignee: 'Alice', due: '2023-11-01', project: 'Website Redesign' },
  { id: 102, title: 'Setup CI/CD Pipeline', status: 'To Do', priority: 'Critical', assignee: 'Bob', due: '2023-10-25', project: 'Mobile App V2' },
  { id: 103, title: 'Write Ad Copy', status: 'Review', priority: 'Medium', assignee: 'Charlie', due: '2023-10-28', project: 'Marketing Campaign' },
  { id: 104, title: 'Database Migration', status: 'Backlog', priority: 'Low', assignee: 'Dave', due: '2023-11-15', project: 'Mobile App V2' },
  { id: 105, title: 'Client Feedback Meeting', status: 'Done', priority: 'High', assignee: 'Alice', due: '2023-10-20', project: 'Website Redesign' }
];

export const dummyTeam = [
  { id: 1, name: 'Alice Smith', role: 'Lead Designer', email: 'alice@company.com', avatar: '/images/avatar1.png' },
  { id: 2, name: 'Bob Jones', role: 'Senior Dev', email: 'bob@company.com', avatar: '/images/avatar2.png' },
];