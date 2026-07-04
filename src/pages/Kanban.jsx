import { useState } from 'react';
import { Card, Badge, Button, Modal, Form } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { useTasks } from '../context/TaskContext';

export default function Kanban() {
  const columns = ['Backlog', 'To Do', 'In Progress', 'Review', 'Done'];
  const { tasks, projects, addTask } = useTasks();
  
  const [showModal, setShowModal] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '', status: 'To Do', priority: 'Medium',
    assignee: 'Current User', project: projects[0]?.title || 'General',
    due: new Date().toISOString().split('T')[0]
  });

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewTask(prev => ({ ...prev, [name]: value }));
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    addTask({ ...newTask, id: Date.now() });
    setNewTask({ ...newTask, title: '' });
    setShowModal(false);
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'Critical': return 'danger';
      case 'High': return 'warning';
      case 'Medium': return 'primary';
      default: return 'secondary';
    }
  };

  return (
    <div className="d-flex flex-column h-100">
      
      {/* Header & Button */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">Board View</h2>
        <button className="btn btn-primary fw-bold" onClick={handleShow}>
          + New Task
        </button>
      </div>

      {/* Horizontal Scroll Area */}
      <div className="kanban-board-container flex-grow-1">
        <div className="kanban-board-inner">
          {columns.map((col) => (
            <div key={col} className="kanban-column d-flex flex-column">
              
              {/* Column Title */}
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="fw-bold m-0 text-uppercase text-muted">{col}</h6>
                <Badge bg="secondary" pill>
                  {tasks.filter(t => t.status === col).length}
                </Badge>
              </div>

              {/* Tasks Vertical Scroll Area */}
              <div className="d-flex flex-column gap-3 pe-2 pb-4" style={{ overflowY: 'auto', flexGrow: 1 }}>
                <AnimatePresence>
                  {tasks.filter(t => t.status === col).map((task) => (
                    <motion.div 
                      key={task.id} 
                      initial={{ opacity: 0, y: -10 }} 
                      animate={{ opacity: 1, y: 0 }} 
                      exit={{ opacity: 0, scale: 0.9 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <Card className="custom-card border-0 p-3 shadow-sm">
                        <div className="d-flex justify-content-between mb-2">
                          <Badge bg={getPriorityColor(task.priority)}>{task.priority}</Badge>
                          <img src={`https://ui-avatars.com/api/?name=${task.assignee}&background=random`} alt="avatar" className="rounded-circle" width="24" height="24"/>
                        </div>
                        <p className="fw-bold mb-1">{task.title}</p>
                        <p className="text-muted small mb-2">{task.project}</p>
                        <div className="text-muted" style={{fontSize: '0.75rem'}}>Due: {task.due}</div>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <Modal show={showModal} onHide={handleClose} centered>
        {/* Same modal code as before... */}
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="fw-bold">Create New Task</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleAddTask}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label className="fw-bold small">Task Title</Form.Label>
              <Form.Control type="text" name="title" value={newTask.title} onChange={handleInputChange} required autoFocus />
            </Form.Group>
            <div className="d-flex gap-3 mb-3">
              <Form.Group className="flex-grow-1">
                <Form.Label className="fw-bold small">Status</Form.Label>
                <Form.Select name="status" value={newTask.status} onChange={handleInputChange}>
                  {columns.map(col => <option key={col} value={col}>{col}</option>)}
                </Form.Select>
              </Form.Group>
              <Form.Group className="flex-grow-1">
                <Form.Label className="fw-bold small">Priority</Form.Label>
                <Form.Select name="priority" value={newTask.priority} onChange={handleInputChange}>
                  <option value="Low">Low</option><option value="Medium">Medium</option>
                  <option value="High">High</option><option value="Critical">Critical</option>
                </Form.Select>
              </Form.Group>
            </div>
            <Form.Group className="mb-3">
              <Form.Label className="fw-bold small">Project</Form.Label>
              <Form.Select name="project" value={newTask.project} onChange={handleInputChange}>
                {projects.map(p => <option key={p.id} value={p.title}>{p.title}</option>)}
              </Form.Select>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer className="border-0 pt-0">
            <Button variant="light" onClick={handleClose}>Cancel</Button>
            <Button variant="primary" type="submit" className="fw-bold">Create Task</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
}