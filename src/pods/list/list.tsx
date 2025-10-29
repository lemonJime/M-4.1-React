import React from "react";
import { Link } from "react-router-dom";
import { useCompany } from "@/scenes";
import "./list.css";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  CardActions,
  Avatar,
  Paper,
  AppBar,
  Toolbar,
} from "@mui/material";
import { getDetailRoute } from "@/core";
import { MemberEntity } from "./list.models";
import { HomeButton } from "@/common";


export const ListPage: React.FC = () => {
  const [members, setMembers] = React.useState<MemberEntity[]>([]);
  const { companyNameContext, setCompanyNameContext } = useCompany();

  const APISearch = (): Promise<void> => {
    return fetch(`https://api.github.com/orgs/${companyNameContext}/members`)
      .then((response) => response.json())
      .then((json) => setMembers(json));
  };

  React.useEffect(() => {
    APISearch();
  }, []);

  const handleSearching = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    APISearch();
  };

  return (
    <Box
      className="list-container"
      sx={{ minHeight: "100vh", bgcolor: "background.default" }}
    >
      <AppBar position="static" elevation={2}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            GitHub Organization Members
          </Typography>
          <HomeButton variant="github" />
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h2" gutterBottom sx={{ mb: 4 }}>
          Buscar Miembros de Organización
        </Typography>

        <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
          <form onSubmit={handleSearching}>
            <Box
              sx={{
                display: "flex",
                gap: 2,
                alignItems: "flex-start",
                flexWrap: "wrap",
              }}
            >
              <TextField
                label="Nombre de la compañía"
                variant="outlined"
                value={companyNameContext}
                onChange={(e) => setCompanyNameContext(e.target.value)}
                placeholder="Ej: lemoncode, microsoft, google"
                sx={{ flexGrow: 1, minWidth: 250 }}
              />
              <Button
                type="submit"
                variant="contained"
                size="large"
                sx={{ minWidth: 120, height: 56 }}
              >
                Buscar
              </Button>
            </Box>
          </form>
        </Paper>

        {members.length > 0 && (
          <>
            <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
              Miembros de {companyNameContext}
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(3, 1fr)",
                },
                gap: 3,
              }}
            >
              {members.map((member) => (
                <Card
                  key={member.id}
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    transition: "transform 0.2s, box-shadow 0.2s",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                    },
                  }}
                >
                  <CardContent sx={{ flexGrow: 1, textAlign: "center" }}>
                    <Avatar
                      src={member.avatar_url}
                      alt={member.login}
                      sx={{
                        width: 100,
                        height: 100,
                        margin: "0 auto 16px",
                        border: "4px solid",
                        borderColor: "primary.main",
                      }}
                    />
                    <Typography variant="body1" gutterBottom>
                      {member.login}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 1 }}
                    >
                      ID: {member.id}
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ justifyContent: "center", pb: 2 }}>
                    <Button
                      component={Link}
                      to={getDetailRoute(member.login)}
                      variant="outlined"
                      size="small"
                    >
                      Ver Detalles
                    </Button>
                  </CardActions>
                </Card>
              ))}
            </Box>
          </>
        )}

        {members.length === 0 && (
          <Box sx={{ textAlign: "center", py: 8 }}>
            <Typography variant="body1" color="text.secondary">
              No se encontraron miembros. Intenta buscar una organización.
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
};
