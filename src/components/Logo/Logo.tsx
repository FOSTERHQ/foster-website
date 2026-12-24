import { siteConfig } from '../../constants/siteConfig';
import './Logo.css';

export type LogoVariant =
  | 'dark'
  | 'light'
  | 'tagline-dark'
  | 'tagline-light'
  | 'symbol'
  | 'symbol-white'
  | 'stacked-dark'
  | 'stacked-light'
  | 'stacked-compact-dark'
  | 'stacked-compact-light'
  | 'wordmark-dark'
  | 'wordmark-light'
  | 'app-icon'
  | 'app-icon-inverse';

export interface LogoProps {
  variant?: LogoVariant;
  size?: 'sm' | 'md' | 'lg';
  alt?: string;
  className?: string;
}

const LOGO_SRC_MAP: Record<LogoVariant, string> = {
  dark: siteConfig.brandAssets.logoDark,
  light: siteConfig.brandAssets.logoLight,
  'tagline-dark': siteConfig.brandAssets.logoTaglineDark,
  'tagline-light': siteConfig.brandAssets.logoTaglineLight,
  symbol: siteConfig.brandAssets.symbol,
  'symbol-white': siteConfig.brandAssets.symbolWhite,
  'stacked-dark': siteConfig.brandAssets.stackedDark,
  'stacked-light': siteConfig.brandAssets.stackedLight,
  'stacked-compact-dark': siteConfig.brandAssets.stackedCompactDark,
  'stacked-compact-light': siteConfig.brandAssets.stackedCompactLight,
  'wordmark-dark': siteConfig.brandAssets.wordmarkDark,
  'wordmark-light': siteConfig.brandAssets.wordmarkLight,
  'app-icon': siteConfig.brandAssets.appIcon,
  'app-icon-inverse': siteConfig.brandAssets.appIconInverse,
};

function getLogoGroup(variant: LogoVariant): string {
  if (variant === 'symbol' || variant === 'symbol-white') return 'symbol';
  if (variant === 'app-icon' || variant === 'app-icon-inverse') return 'app-icon';
  if (variant === 'wordmark-dark' || variant === 'wordmark-light') return 'wordmark';
  if (variant.startsWith('stacked-compact')) return 'stacked-compact';
  if (variant.startsWith('stacked')) return 'stacked';
  if (variant.startsWith('tagline')) return 'tagline';
  return 'horizontal';
}

export function Logo({
  variant = 'dark',
  size = 'md',
  alt,
  className = '',
}: LogoProps) {
  const src = LOGO_SRC_MAP[variant];
  const group = getLogoGroup(variant);
  const resolvedAlt =
    alt ??
    (group === 'symbol' || group === 'app-icon'
      ? `${siteConfig.name} symbol`
      : siteConfig.name);

  const classes = [
    'foster-logo',
    `foster-logo--${group}`,
    `foster-logo--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <img src={src} alt={resolvedAlt} className={classes} />;
}
