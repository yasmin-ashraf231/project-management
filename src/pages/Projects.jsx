import { useState } from 'react';
import { Row, Col, Card, Badge, ProgressBar, Button, Modal, Form } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FiTrash2 } from 'react-icons/fi'; // Imported Trash Icon
import { useTasks } from '../context/TaskContext';

export default function Projects() {
  // Imported deleteProject from global state
  const { projects, addProject, deleteProject } = useTasks();
  
  const [showModal, setShowModal] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    manager: 'Current User',
    status: 'Planning',
    progress: 0,
    color: '#2563eb'
  });

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProject(prev => ({ ...prev, [name]: value }));
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    const projectToAdd = {
      ...newProject,
      id: Date.now()
    };
    
    addProject(projectToAdd);
    setNewProject({ ...newProject, title: '', description: '' });
    setShowModal(false);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">Projects</h2>
        <Button variant="primary" className="fw-bold" onClick={handleShow}>
          + Create Project
        </Button>
      </div>

      <Row className="g-4">
        {projects.map((proj, index) => (
          <Col md={4} sm={6} key={proj.id}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ delay: index * 0.1 }}
            >
              <Card className="custom-card h-100 p-4 border-0">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <div style={{width: '16px', height: '16px', borderRadius: '4px', backgroundColor: proj.color}}></div>
                    <h5 className="fw-bold m-0">{proj.title}</h5>
                  </div>
                  
                  {/* Delete Button */}
                  <Button 
                    variant="link" 
                    className="text-danger p-0 m-0 border-0" 
                    onClick={() => deleteProject(proj.id)}
                    title="Delete Project"
                  >
                    <FiTrash2 size={18} />
                  </Button>
                </div>
                
                <p className="text-muted small mb-4">{proj.description}</p>
                
                <div className="mb-3">
                  <div className="d-flex justify-content-between small mb-1 fw-bold">
                    <span>Progress</span>
                    <span>{proj.progress}%</span>
                  </div>
                  <ProgressBar now={proj.progress} variant={proj.progress === 100 ? 'success' : 'primary'} style={{ height: '6px' }}/>
                </div>

                <div className="d-flex justify-content-between align-items-center mt-auto pt-3 border-top">
                  <span className="small text-muted">Manager: <span className="fw-bold text-body">{proj.manager}</span></span>
                  <Badge bg={proj.status === 'Completed' ? 'success' : 'light'} text={proj.status === 'Completed' ? 'white' : 'dark'}>
                    {proj.status}
                  </Badge>
                </div>
              </Card>
            </motion.div>
          </Col>
        ))}
      </Row>

      {/* Create New Project Modal */}
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="fw-bold">Create New Project</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleAddProject}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label className="fw-bold small">Project Title</Form.Label>
              <Form.Control 
                type="text" 
                name="title"
                placeholder="e.g. Q4 Marketing Campaign" 
                value={newProject.title}
                onChange={handleInputChange}
                required 
                autoFocus
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-bold small">Description</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={3}
                name="description"
                placeholder="Brief description of the project..." 
                value={newProject.description}
                onChange={handleInputChange}
                required 
              />
            </Form.Group>

            <div className="d-flex gap-3 mb-3">
              <Form.Group className="flex-grow-1">
                <Form.Label className="fw-bold small">Status</Form.Label>
                <Form.Select name="status" value={newProject.status} onChange={handleInputChange}>
                  <option value="Planning">Planning</option>
                  <option value="In Progress">In Progress</option>
                  <option value="On Hold">On Hold</option>
                  <option value="Completed">Completed</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="flex-grow-1">
                <Form.Label className="fw-bold small">Theme Color</Form.Label>
                <Form.Control 
                  type="color" 
                  name="color"
                  value={newProject.color}
                  onChange={handleInputChange}
                  title="Choose project color"
                  className="w-100 p-1"
                  style={{ height: '38px', cursor: 'pointer' }}
                />
              </Form.Group>
            </div>
          </Modal.Body>
          <Modal.Footer className="border-0 pt-0">
            <Button variant="light" onClick={handleClose}>Cancel</Button>
            <Button variant="primary" type="submit" className="fw-bold">Create Project</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
}