import { Container } from '../Container/Container';
import { Logo } from '../Logo/Logo';
import './RouteLoader.css';

export interface RouteLoaderProps {
  label?: string;
}

export function RouteLoader({ label = 'Loading page' }: RouteLoaderProps) {
  return (
    <section
      className="route-loader"
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="route-loader__rail" aria-hidden="true">
        <span className="route-loader__rail-bar" />
      </div>

      <Container className="route-loader__inner">
        <div className="route-loader__emblem" aria-hidden="true">
          <svg
            className="route-loader__ring"
            viewBox="0 0 56 56"
            fill="none"
            focusable="false"
          >
            <circle
              className="route-loader__track"
              cx="28"
              cy="28"
              r="25"
              strokeWidth="1.5"
            />
            <circle
              className="route-loader__arc"
              cx="28"
              cy="28"
              r="25"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>

          <span className="route-loader__mark">
            <Logo
              variant="symbol"
              size="sm"
              alt=""
              className="route-loader__symbol"
            />
          </span>
        </div>

        <div className="route-loader__copy">
          <p className="route-loader__label">{label}</p>
          <span className="route-loader__bar" aria-hidden="true">
            <span className="route-loader__bar-fill" />
          </span>
        </div>
      </Container>
    </section>
  );
}
