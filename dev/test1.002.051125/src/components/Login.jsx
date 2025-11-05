import { Container, Card, Button } from 'react-bootstrap';
import { FcGoogle } from 'react-icons/fc';
import { useStore } from '../store/useStore';

export default function Login() {
  const { setUser } = useStore();
  
  const handleGoogleSignIn = () => {
    // Mock user for prototyping
    const mockUser = {
      uid: 'mock-user-123',
      displayName: 'John Doe',
      email: 'john.doe@example.com',
      photoURL: 'https://via.placeholder.com/32x32/3C8D8A/FFFFFF?text=JD'
    };
    setUser(mockUser);
  };

  return (
    <Container className="d-flex align-items-center justify-content-center min-vh-100">
      <Card className="text-center p-4" style={{ maxWidth: '400px', width: '100%' }}>
        <Card.Body>
          <h1 className="mb-4">Thesoochi</h1>
          <p className="text-muted mb-4">Your personal task management companion</p>
          <Button 
            variant="outline-dark" 
            size="lg" 
            className="w-100 d-flex align-items-center justify-content-center"
            onClick={handleGoogleSignIn}
          >
            <FcGoogle className="me-2" size={20} />
            Sign in with Google
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
}