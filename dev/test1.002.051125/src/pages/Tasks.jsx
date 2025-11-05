import { useState } from 'react';
import { Container, Row, Col, Button, Form } from 'react-bootstrap';
import { FiPlus, FiSearch } from 'react-icons/fi';
import { useStore } from '../store/useStore';
import TaskCard from '../components/TaskCard';
import AddTaskForm from '../components/AddTaskForm';
import Calendar from './Calendar';

export default function Tasks() {
  const [showAddTask, setShowAddTask] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { tasks, currentView, filter } = useStore();

  if (currentView === 'calendar') {
    return <Calendar />;
  }

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesView = currentView === 'projects' ? task.type === 'project' : task.type === 'quick';
    const matchesFilter = filter === 'all' || 
      (filter === 'completed' && task.completed) ||
      (filter === 'important' && task.important) ||
      (filter === 'urgent' && task.urgent) ||
      (filter === 'today' && task.dueDate === new Date().toISOString().split('T')[0]);
    
    return matchesSearch && matchesView && matchesFilter;
  });

  const viewTitle = currentView === 'projects' ? 'Projects' : 'Quickies';

  return (
    <Container fluid className="p-4">
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1>सूची</h1>
              <h5 className="text-muted">{viewTitle}</h5>
            </div>
            <Button 
              variant="link"
              className="p-2 rounded-circle"
              style={{ width: '40px', height: '40px', backgroundColor: 'var(--accent-primary)', color: 'white' }}
              onClick={() => setShowAddTask(true)}
            >
              <FiPlus size={20} />
            </Button>
          </div>
          
          <div className="d-flex justify-content-center mb-4">
            <div className="position-relative" style={{ width: '400px' }}>
              <FiSearch className="position-absolute" style={{ left: '12px', top: '50%', transform: 'translateY(-50%)', zIndex: 10, color: '#6c757d' }} />
              <Form.Control
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="ps-5"
                style={{ borderRadius: '25px', border: '2px solid #e9ecef', paddingLeft: '40px' }}
              />
            </div>
          </div>
        </Col>
      </Row>

      <Row>
        <Col>
          {filteredTasks.length === 0 ? (
            <p className="text-muted">
              No {viewTitle.toLowerCase()} yet. {currentView === 'projects' ? 'Create your first project!' : 'Add some daily items!'}
            </p>
          ) : (
            filteredTasks.map(task => <TaskCard key={task.id} task={task} />)
          )}
        </Col>
      </Row>

      <AddTaskForm 
        show={showAddTask} 
        onHide={() => setShowAddTask(false)} 
      />
    </Container>
  );
}