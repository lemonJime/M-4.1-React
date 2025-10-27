import react from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import {
  ListPage,
  ListRickMortyPage,
  DetailPage,
  DetailCharacterPage,
  OptionsPage,
} from "@/pods";
import { CompanyProvider } from "@/scenes";
import { ROUTES } from "@/core/router";

export const AppRouter: react.FC = () => {
  return (
    <Routes>
      {/* <Route path="/" element={<LoginPage />} /> */}
      <Route path={ROUTES.home} element={<OptionsPage />} />
      <Route path={ROUTES.list} element={<ListPage />} />
      <Route path={ROUTES.detail} element={<DetailPage />} />
      <Route path={ROUTES.rickMorty} element={<ListRickMortyPage />} />
      <Route path={ROUTES.detailRickMorty} element={<DetailCharacterPage />} />
      <Route path="*" element={<Navigate to={ROUTES.home} />} />
    </Routes>
  );
};
