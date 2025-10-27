import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Container,
  Button,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Box,
  Typography,
} from "@mui/material";
import "./rick-morty.css";
import { getDetailRickMortyRoute } from "@/core"; 

export interface Origin {
  name: string;
  url: string;
}

export interface Location {
  name: string;
  url: string;
}

export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: Origin;
  location: Location;
  image: string;
  episode: string[];
  url: string;
  created: string;
}

interface ApiResponse {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Character[];
}

export const ListRickMortyPage: React.FC = () => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [cache, setCache] = useState<Record<number, Character[]>>({});
  const [searchParams, setSearchParams] = useSearchParams(); 
  console.log(`searchParams: ${searchParams}`);
  const currentPage = Number(searchParams.get("page") || "1");

  const fetchCharacters = async (page: number) => {
    if (cache[page]) {
      setCharacters(cache[page]);
      return;
    }

    try {
      const response = await fetch(
        `https://rickandmortyapi.com/api/character/?page=${page}`
      );
      const data: ApiResponse = await response.json();

      setCache((previousCache) => ({
        ...previousCache,
        [page]: data.results,
      }));

      setCharacters(data.results);
      setTotalPages(data.info.pages);
    } catch (error) {
      console.error("Error fetching characters:", error);
    }
  };

  useEffect(() => {
    fetchCharacters(currentPage);
  }, [currentPage]);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setSearchParams({ page: (currentPage + 1).toString() });
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setSearchParams({ page: (currentPage - 1).toString() });
    }
  };

  const getStatusClass = (status: string) => {
    switch (status.toLowerCase()) {
      case "alive":
        return "chip-alive";
      case "dead":
        return "chip-dead";
      default:
        return "chip-unknown";
    }
  };

  return (
    <div className="rick-morty-list">
      <Container maxWidth="xl">
        <h2 className="rick-morty-title">Rick and Morty Characters</h2>

        <div className="characters-grid">
          {characters.map((character) => (
            <Card key={character.id} className="character-card">
              <CardMedia
                component="img"
                image={character.image}
                alt={character.name}
              />
              <CardContent className="character-info">
                <Typography className="character-name">
                  <span className="character-name">{character.name}</span>
                </Typography>

                <div className="character-details">
                  <span className={`chip ${getStatusClass(character.status)}`}>
                    {character.status}
                  </span>
                  <span className="chip chip-species">{character.species}</span>
                </div>

                <Typography className="character-text">
                  <strong>Gender:</strong> {character.gender}
                </Typography>

                <Typography
                  className="character-text"
                  style={{
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  <strong>Origin:</strong> {character.origin.name}
                </Typography>
              </CardContent>

              <CardActions sx={{ padding: "0 16px 16px" }}>
                <Button
                  component={Link}
                  to={`${getDetailRickMortyRoute(character.id)}?page=${currentPage}`}
                  variant="contained"
                  className="view-detail-btn"
                >
                  Ver Detalle
                </Button>
              </CardActions>
            </Card>
          ))}
        </div>

        <div className="pagination-container">
          <button
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
            className="pagination-btn"
          >
            Previous
          </button>
          <span className="pagination-info">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="pagination-btn"
          >
            Next
          </button>
        </div>
      </Container>
    </div>
  );
};
