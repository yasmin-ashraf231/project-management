import { useState } from 'react';
import { Container, Card, Form, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="vh-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: 'var(--bg-color)' }}>
      <Container>
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.4 }}>
          <Card className="custom-card mx-auto p-4" style={{ maxWidth: '400px' }}>
            <h3 className="text-center mb-4 fw-bold">{isLogin ? 'Welcome Back' : 'Create Account'}</h3>
            <Form onSubmit={handleSubmit}>
              {!isLogin && (
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control type="text" placeholder="John Doe" required />
                </Form.Group>
              )}
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" placeholder="name@company.com" required />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control type="password" placeholder="••••••••" required />
              </Form.Group>
              {isLogin && (
                <div className="d-flex justify-content-between mb-3 text-muted small">
                  <Form.Check type="checkbox" label="Remember me" />
                  <span style={{ cursor: 'pointer' }} className="text-primary">Forgot Password?</span>
                </div>
              )}
              <Button variant="primary" type="submit" className="w-100 mb-3 py-2 fw-bold">
                {isLogin ? 'Sign In' : 'Sign Up'}
              </Button>
            </Form>
            <div className="text-center text-muted small mt-3">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <span style={{ cursor: 'pointer' }} className="text-primary fw-bold" onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? 'Register' : 'Login'}
              </span>
            </div>
          </Card>
        </motion.div>
      </Container>
    </div>
  );
}