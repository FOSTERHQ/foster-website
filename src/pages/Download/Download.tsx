import { Monitor } from 'lucide-react';
import { Button } from '../../components/Button/Button';
import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../constants/siteConfig';
import './Download.css';

const DESKTOP_PLATFORMS = [
  { name: 'Windows', details: 'Desktop application installer placeholder' },
  { name: 'macOS', details: 'Apple Silicon and Intel build placeholder' },
  { name: 'Linux', details: 'AppImage and package placeholder' },
] as const;

export function Download() {
  return (
    <section className="download-page">
      <Container className="download-page__inner">
        <SectionHeading
          eyebrow="Download"
          headingAs="h1"
          title="Get the FOSTER desktop application."
          description="The FOSTER communication and collaboration software runs as a dedicated desktop client across your organization."
        />

        <ul className="download-page__platforms">
          {DESKTOP_PLATFORMS.map((platform) => (
            <li key={platform.name} className="download-page__card">
              <Monitor size={24} strokeWidth={1.75} aria-hidden="true" />
              <h2>{platform.name}</h2>
              <p className="text-secondary">{platform.details}</p>
            </li>
          ))}
        </ul>

        <div>
          <Button to={siteConfig.routes.contact} variant="secondary">
            Need enterprise deployment assistance?
          </Button>
        </div>
      </Container>
    </section>
  );
}
