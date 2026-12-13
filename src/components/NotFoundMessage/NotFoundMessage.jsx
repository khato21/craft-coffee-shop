import Button from "../Button/Button";

import { Container, Title } from "./NotFoundMessage.styles";

const NotFoundMessage = ({ title, buttonText, onBack }) => {
  return (
    <Container>
      <Title>{title}</Title>

      <Button onClick={onBack}>{buttonText}</Button>
    </Container>
  );
};

export default NotFoundMessage;
