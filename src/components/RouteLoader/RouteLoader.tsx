import { Container } from '../Container/Container';
import './RouteLoader.css';

export function RouteLoader() {
  return (
    <section
      className="route-loader"
      role="status"
      aria-live="polite"
      aria-label="Loading page content"
    >
      <Container className="route-loader__inner">
        <span className="route-loader__spinner" aria-hidden="true" />
        <p className="route-loader__label">Loading page...</p>
      </Container>
    </section>
  );
}
