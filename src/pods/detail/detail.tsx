import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import './detail.css';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Avatar,
  Button,
  CircularProgress,
  Chip,
  Divider,
} from "@mui/material";


interface UserDetail {
  login: string;
  id: number;
  avatar_url: string;
  name: string;
  company: string;
  location: string;
  bio: string;
  blog: string;
  public_repos: number;
  followers: number;
  following: number;
}

export const DetailPage: React.FC = () => {
  const { id } = useParams();
  const [user, setUser] = useState<UserDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://api.github.com/users/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching user:", error);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (!user) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: "center" }}>
        <Typography variant="h5" color="error">
          No se pudo cargar la información del usuario
        </Typography>
        <Button
          component={Link}
          to="/list"
          sx={{ mt: 3 }}
        >
          Volver al listado
        </Button>
      </Container>
    );
  }

  return (
    <Box className="detail-container" sx={{ minHeight: "100vh", bgcolor: "background.default", py: 4 }}>
      <Container maxWidth="md">
        <Button
          component={Link}
          to="/list"
          sx={{ mb: 3 }}
          variant="outlined"
        >
          Volver al listado
        </Button>

        <Card elevation={3}>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ textAlign: "center", mb: 4 }}>
              <Avatar
                src={user.avatar_url}
                alt={user.login}
                sx={{
                  width: 150,
                  height: 150,
                  margin: "0 auto 24px",
                  border: "5px solid",
                  borderColor: "primary.main",
                }}
              />
              <Typography variant="h4" gutterBottom>
                {user.name || user.login}
              </Typography>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                @{user.login}
              </Typography>
              <Chip
                label={`ID: ${user.id}`}
                color="primary"
                sx={{ mt: 1 }}
              />
            </Box>

            {user.bio && (
              <Box sx={{ mb: 3 }}>
                <Typography variant="body1" color="text.secondary" sx={{ textAlign: "center" }}>
                  {user.bio}
                </Typography>
              </Box>
            )}

            <Divider sx={{ my: 3 }} />

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {user.location && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Typography variant="body1">{user.location}</Typography>
                </Box>
              )}

              {user.company && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Typography variant="body1">{user.company}</Typography>
                </Box>
              )}

              {user.blog && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Typography
                    variant="body1"
                    component="a"
                    href={
                      user.blog.startsWith("http")
                        ? user.blog
                        : `https://${user.blog}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ color: "primary.main", textDecoration: "none" }}
                  >
                    {user.blog}
                  </Typography>
                </Box>
              )}
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 3,
                textAlign: "center",
              }}
            >
              <Box>
                <Typography variant="h5" color="primary.main">
                  {user.public_repos}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Repositorios
                </Typography>
              </Box>
              <Box>
                <Typography variant="h5" color="primary.main">
                  {user.followers}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Seguidores
                </Typography>
              </Box>
              <Box>
                <Typography variant="h5" color="primary.main">
                  {user.following}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Siguiendo
                </Typography>
              </Box>
            </Box>

            <Box sx={{ mt: 4, textAlign: "center" }}>
              <Button
                variant="contained"
                href={`https://github.com/${user.login}`}
                target="_blank"
                rel="noopener noreferrer"
                size="large"
              >
                Ver perfil en GitHub
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};