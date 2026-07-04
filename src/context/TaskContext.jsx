import { createContext, useState, useEffect, useContext } from 'react';
import { dummyTasks, dummyProjects } from '../data/dummyData';

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('nexus_tasks');
    return savedTasks ? JSON.parse(savedTasks) : dummyTasks;
  });

  const [projects, setProjects] = useState(() => {
    const savedProjects = localStorage.getItem('nexus_projects');
    return savedProjects ? JSON.parse(savedProjects) : dummyProjects;
  });

  useEffect(() => {
    localStorage.setItem('nexus_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('nexus_projects', JSON.stringify(projects));
  }, [projects]);

  const addTask = (task) => {
    setTasks((prevTasks) => [task, ...prevTasks]);
  };

  const addProject = (project) => {
    setProjects((prevProjects) => [project, ...prevProjects]);
  };

  // New function to delete a project
  const deleteProject = (projectId) => {
    setProjects((prevProjects) => prevProjects.filter(p => p.id !== projectId));
    // Optional: You can also delete all tasks associated with this project here
  };

  return (
    <TaskContext.Provider value={{ tasks, projects, addTask, addProject, deleteProject }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);