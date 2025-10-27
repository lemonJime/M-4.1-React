import { Box, Card, CardContent, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import './options-page.css';

export const OptionsPage = () => {
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  return (
    <div className="options-container">
      <Box className="options-content">
        <Typography variant="h3" component="h1" className="options-title">
          Selecciona una opción
        </Typography>

        <Box className="options-cards">
          <Card 
            className="option-card"
            onClick={() => handleNavigation('/list')}
          >
            <CardContent className="card-content">
              <Typography variant="h5" component="h2">
                GitHub Members
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Busca y explora miembros de organizaciones en GitHub
              </Typography>
            </CardContent>
          </Card>

          <Card 
            className="option-card"
            onClick={() => handleNavigation('/rick-morty')}
          >
            <CardContent className="card-content">
              <Typography variant="h5" component="h2">
                Rick and Morty
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Descubre personajes del universo de Rick y Morty
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </div>
  );
};

export default OptionsPage;