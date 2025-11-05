import { Container, Button, ButtonGroup } from 'react-bootstrap';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useStore } from '../store/useStore';

export default function Calendar() {
  const { tasks } = useStore();

  const events = tasks
    .filter(task => task.dueDate)
    .map(task => ({
      id: task.id,
      title: task.title,
      date: task.dueDate,
      backgroundColor: task.completed ? '#A8C686' : '#3C8D8A',
      borderColor: task.completed ? '#A8C686' : '#3C8D8A'
    }));

  return (
    <Container fluid className="p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>सूची</h1>
        <div className="d-flex align-items-center gap-3">
          <ButtonGroup>
            <Button variant="outline-secondary" size="sm">
              <FiChevronLeft />
            </Button>
            <Button variant="outline-secondary" size="sm">
              <FiChevronRight />
            </Button>
          </ButtonGroup>
          <Button variant="outline-primary" size="sm">Today</Button>
          <ButtonGroup>
            <Button variant="outline-secondary" size="sm">Month</Button>
            <Button variant="outline-secondary" size="sm">Week</Button>
            <Button variant="outline-secondary" size="sm">Day</Button>
          </ButtonGroup>
        </div>
      </div>
      <div className="bg-white rounded p-3" style={{ border: '1px solid #dadce0' }}>
        <FullCalendar
          plugins={[dayGridPlugin]}
          initialView="dayGridMonth"
          events={events}
          height="auto"
          headerToolbar={false}
          dayHeaderFormat={{ weekday: 'short' }}
        />
      </div>
    </Container>
  );
}