import Logo from "../Logo/Logo";
import Navigation from "../Navigation/Navigation";

import { HeaderContainer } from "./Header.styles";

const Header = () => {
  return (
    <HeaderContainer>
      <Logo />
      <Navigation />
    </HeaderContainer>
  );
};

export default Header;
