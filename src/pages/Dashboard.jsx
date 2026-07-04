import { Row, Col, Card, ProgressBar, Badge } from 'react-bootstrap';
import { FiTrendingUp, FiCheckCircle, FiClock, FiAlertCircle } from 'react-icons/fi';
import { useTasks } from '../context/TaskContext'; // Read from shared Context

export default function Dashboard() {
  const { tasks, projects } = useTasks();

  const stats = [
    { title: 'Total Projects', value: projects.length, icon: <FiTrendingUp size={24}/>, color: 'text-primary' },
    { title: 'Completed Tasks', value: tasks.filter(t => t.status === 'Done').length, icon: <FiCheckCircle size={24}/>, color: 'text-success' },
    { title: 'Pending Tasks', value: tasks.filter(t => t.status !== 'Done').length, icon: <FiClock size={24}/>, color: 'text-warning' },
    { title: 'Overdue', value: 2, icon: <FiAlertCircle size={24}/>, color: 'text-danger' },
  ];

  return (
    <div>
      <h2 className="mb-4 fw-bold">Dashboard Overview</h2>
      
      <Row className="g-4 mb-4">
        {stats.map((stat, i) => (
          <Col md={3} sm={6} key={i}>
            <Card className="custom-card h-100 border-0 p-3">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-muted mb-1 small text-uppercase fw-bold">{stat.title}</p>
                  <h3 className="mb-0 fw-bold">{stat.value}</h3>
                </div>
                <div className={`${stat.color} bg-opacity-10 p-3 rounded-circle bg-light`}>
                  {stat.icon}
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row className="g-4">
        <Col md={8}>
          <Card className="custom-card border-0 p-4 h-100">
            <h5 className="fw-bold mb-4">Active Projects Progress</h5>
            {projects.map(proj => (
              <div key={proj.id} className="mb-4">
                <div className="d-flex justify-content-between mb-1">
                  <span className="fw-bold">{proj.title}</span>
                  <span className="text-muted">{proj.progress}%</span>
                </div>
                <ProgressBar now={proj.progress} style={{ height: '8px' }} variant={proj.progress === 100 ? 'success' : 'primary'} />
              </div>
            ))}
          </Card>
        </Col>

        <Col md={4}>
          <Card className="custom-card border-0 p-4 h-100">
            <h5 className="fw-bold mb-4">Today's Tasks</h5>
            <div className="d-flex flex-column gap-3">
              {tasks.slice(0, 4).map(task => (
                <div key={task.id} className="d-flex align-items-center gap-3 border-bottom pb-2">
                  <div style={{width: '12px', height: '12px', borderRadius: '50%', backgroundColor: task.priority === 'Critical' ? 'red' : 'blue'}}></div>
                  <div className="flex-grow-1">
                    <p className="mb-0 fw-bold small">{task.title}</p>
                    <p className="mb-0 text-muted" style={{fontSize: '0.75rem'}}>{task.project}</p>
                  </div>
                  <Badge bg="light" text="dark">{task.status}</Badge>
                </div>
              ))}
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}