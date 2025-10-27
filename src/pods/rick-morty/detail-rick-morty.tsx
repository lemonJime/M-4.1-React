import { Button, Container, Typography, Box, Card, CardMedia } from "@mui/material";
import React, { useState, useEffect } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import "./rick-morty.css";

// TO-DO: CAMBIAR LAS INTERFACES A UN MODEL
export interface CharacterData {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: CharacterOrigin;
  location: CharacterLocation;
  image: string;
  episode: string[];
  url: string;
  created: string;
}

export interface CharacterOrigin {
  name: string;
  url: string;
}

export interface CharacterLocation {
  name: string;
  url: string;
}

export const DetailCharacterPage: React.FC = () => {
  const { id } = useParams();
  const [character, setCharacter] = useState<CharacterData | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams(); 
  const pageFromUrl = searchParams.get("page") || "1";

  useEffect(() => {
    setLoading(true);
    fetch(`https://rickandmortyapi.com/api/character/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setCharacter(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(`Error fetching character: ${error}`);
        setLoading(false);
      });
  }, [id]);

  const getStatusClass = (status: string) => {
    switch (status.toLowerCase()) {
      case 'alive':
        return 'chip-alive';
      case 'dead':
        return 'chip-dead';
      default:
        return 'chip-unknown';
    }
  };

  if (loading) {
    return (
      <div className="rick-morty-detail">
        <Container maxWidth="md" className="loading-container">
          <Typography className="loading-text">
            Cargando personaje...
          </Typography>
        </Container>
      </div>
    );
  }

  if (!character) {
    return (
      <div className="rick-morty-detail">
        <Container maxWidth="md" sx={{ py: 8, textAlign: "center" }}>
          <Typography variant="h5" className="loading-text">
            No se pudo cargar la información del personaje
          </Typography>
          <Button 
            component={Link} 
            to="/list-rick-morty" 
            variant="contained"
            sx={{ mt: 3 }}
            className="back-btn"
          >
            Volver al listado
          </Button>
        </Container>
      </div>
    );
  }

  return (
    <div className="rick-morty-detail">
      <Container maxWidth="lg">
        <Button
          component={Link}
          //to="/list-rick-morty"
          to={`/rick-morty?page=${pageFromUrl}`} 
          variant="outlined"
          className="back-btn"
        >
          ← Volver al listado
        </Button>

        <div className="detail-container">
          <div className="detail-image-container">
            <img
              src={character.image}
              alt={character.name}
              className="detail-image"
            />
          </div>

          <div className="detail-content">
            <h2 className="detail-title">{character.name}</h2>

            <div className="detail-chips">
              <span className={`chip chip-large ${getStatusClass(character.status)}`}>
                {character.status}
              </span>
              <span className="chip chip-large chip-species">
                {character.species}
              </span>
              {character.type && (
                <span className="chip chip-large" style={{ backgroundColor: '#c553dc', color: '#050505' }}>
                  {character.type}
                </span>
              )}
            </div>

            <div className="detail-info-box">
              <div className="info-section">
                <div className="info-header">
                  👤 Información Personal
                </div>
                <div className="info-divider"></div>
                <div className="info-grid">
                  <div className="info-item">
                    <Typography className="info-text">
                      <span className="info-label">ID:</span> #{character.id}
                    </Typography>
                  </div>
                  <div className="info-item">
                    <Typography className="info-text">
                      <span className="info-label">Género:</span> {character.gender}
                    </Typography>
                  </div>
                </div>
              </div>

              <div className="info-section">
                <div className="info-header">
                  🌍 Origen
                </div>
                <div className="info-divider"></div>
                <Typography className="info-text">
                  {character.origin.name}
                </Typography>
              </div>

              <div className="info-section">
                <div className="info-header">
                  📍 Última ubicación conocida
                </div>
                <div className="info-divider"></div>
                <Typography className="info-text">
                  {character.location.name}
                </Typography>
              </div>

              <div className="info-section">
                <div className="info-header">
                  📺 Episodios
                </div>
                <div className="info-divider"></div>
                <Typography className="info-text">
                  Aparece en <strong>{character.episode.length}</strong> episodios
                </Typography>
              </div>
            </div>

          </div>
        </div>
      </Container>
    </div>
  );
};