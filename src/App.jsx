import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { TaskProvider } from './context/TaskContext'; // Import the unified Provider

// Components
import Layout from './components/Layout';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Kanban from './pages/Kanban';
import Projects from './pages/Projects';

const Settings = () => <div><h2>Settings</h2><p className="text-muted">Configuration page placeholder.</p></div>;
const Team = () => <div><h2>Team Directory</h2><p className="text-muted">Team members placeholder.</p></div>;

function App() {
  return (
    <ThemeProvider>
      <TaskProvider> {/* Wrap the entire app to provide global state */}
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Auth />} />
            
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/kanban" element={<Kanban />} />
              <Route path="/team" element={<Team />} />
              <Route path="/settings" element={<Settings />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </TaskProvider>
    </ThemeProvider>
  );
}

export default App;