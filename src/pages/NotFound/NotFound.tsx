import { siteConfig } from '../../constants/siteConfig';
import { Button } from '../../components/Button/Button';
import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import './NotFound.css';

export function NotFound() {
  return (
    <section className="not-found-page">
      <Container size="narrow" className="not-found-page__inner">
        <SectionHeading
          eyebrow="404"
          headingAs="h1"
          title="This page could not be found."
          description="The route you requested does not exist or may have moved. Return to the homepage to continue exploring FOSTER."
          align="center"
        />
        <Button to={siteConfig.routes.home} variant="primary">
          Return to Home
        </Button>
      </Container>
    </section>
  );
}
