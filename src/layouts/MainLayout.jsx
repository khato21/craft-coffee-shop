import { Outlet } from "react-router-dom";

import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

import { MainContainer } from "./MainLayout.styles";

const MainLayout = () => {
  return (
    <>
      <Header />

      <MainContainer>
        <Outlet />
      </MainContainer>

      <Footer />
    </>
  );
};

export default MainLayout;
