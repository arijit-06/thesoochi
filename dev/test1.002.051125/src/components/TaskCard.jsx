import { Card, Form, Button } from 'react-bootstrap';
import { FiTrash2, FiEdit3, FiStar } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';

export default function TaskCard({ task }) {
  const { updateTask, deleteTask } = useStore();

  const handleToggleComplete = () => {
    updateTask(task.id, { completed: !task.completed });
  };

  const handleToggleImportant = () => {
    updateTask(task.id, { important: !task.important });
  };

  const handleToggleUrgent = () => {
    updateTask(task.id, { urgent: !task.urgent });
  };

  const handleDelete = () => {
    deleteTask(task.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -2 }}
    >
      <Card className="task-card mb-3 border-0">
        <Card.Body className="p-3">
          <div className="d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center flex-grow-1">
              <Form.Check
                type="checkbox"
                checked={task.completed}
                onChange={handleToggleComplete}
                className="me-3"
              />
              <div className="flex-grow-1">
                <div className="d-flex align-items-center gap-2">
                  <h6 className={`mb-1 ${task.completed ? 'text-decoration-line-through text-muted' : ''}`}>
                    {task.title}
                  </h6>
                  {task.important && (
                    <FiStar className="text-warning" size={14} fill="currentColor" />
                  )}
                  {task.urgent && (
                    <span className="badge bg-danger small">Urgent</span>
                  )}
                </div>
                {task.description && (
                  <p className="text-muted small mb-0">{task.description}</p>
                )}
                {task.dueDate && (
                  <small className="text-muted">Due: {new Date(task.dueDate).toLocaleDateString()}</small>
                )}
              </div>
            </div>
            <div className="d-flex gap-1">
              <Button 
                variant="link" 
                size="sm" 
                className={`p-1 ${task.important ? 'text-warning' : 'text-muted'}`}
                onClick={handleToggleImportant}
                title="Mark as Important"
              >
                <FiStar size={16} fill={task.important ? 'currentColor' : 'none'} />
              </Button>
              <Button 
                variant="link" 
                size="sm" 
                className={`p-1 ${task.urgent ? 'text-danger' : 'text-muted'}`}
                onClick={handleToggleUrgent}
                title="Mark as Urgent"
              >
                !
              </Button>
              <Button variant="link" size="sm" className="p-1 text-muted">
                <FiEdit3 size={16} />
              </Button>
              <Button variant="link" size="sm" className="p-1 text-danger" onClick={handleDelete}>
                <FiTrash2 size={16} />
              </Button>
            </div>
          </div>
        </Card.Body>
      </Card>
    </motion.div>
  );
}