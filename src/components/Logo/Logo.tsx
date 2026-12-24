import { siteConfig } from '../../constants/siteConfig';
import './Logo.css';

export type LogoVariant =
  | 'dark'
  | 'light'
  | 'horizontal-dark'
  | 'horizontal-light'
  | 'tagline-dark'
  | 'tagline-light'
  | 'symbol'
  | 'symbol-dark'
  | 'symbol-light'
  | 'symbol-white'
  | 'stacked-dark'
  | 'stacked-light'
  | 'stacked-compact-dark'
  | 'stacked-compact-light'
  | 'wordmark-dark'
  | 'wordmark-light'
  | 'app-icon'
  | 'app-icon-inverse';

export type LogoSize = 'sm' | 'md' | 'lg';

export interface LogoProps {
  variant?: LogoVariant;
  size?: LogoSize;
  alt?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'auto' | 'low';
  className?: string;
}

type LogoGroup =
  | 'horizontal'
  | 'tagline'
  | 'stacked'
  | 'stacked-compact'
  | 'wordmark'
  | 'symbol'
  | 'app-icon';

const LOGO_DIMENSIONS_MAP: Record<LogoGroup, { width: number; height: number }> = {
  horizontal: { width: 554, height: 100 },
  tagline: { width: 564, height: 113 },
  stacked: { width: 418, height: 257 },
  'stacked-compact': { width: 418, height: 224 },
  wordmark: { width: 418, height: 80 },
  symbol: { width: 512, height: 512 },
  'app-icon': { width: 512, height: 512 },
};

const LOGO_SRC_MAP: Record<LogoVariant, string> = {
  dark: siteConfig.brandAssets.logoDark,
  light: siteConfig.brandAssets.logoLight,
  'horizontal-dark': siteConfig.brandAssets.logoDark,
  'horizontal-light': siteConfig.brandAssets.logoLight,
  'tagline-dark': siteConfig.brandAssets.logoTaglineDark,
  'tagline-light': siteConfig.brandAssets.logoTaglineLight,
  symbol: siteConfig.brandAssets.symbol,
  'symbol-dark': siteConfig.brandAssets.symbol,
  'symbol-light': siteConfig.brandAssets.symbolWhite,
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

function getLogoGroup(variant: LogoVariant): LogoGroup {
  if (variant.startsWith('symbol')) return 'symbol';
  if (variant.startsWith('app-icon')) return 'app-icon';
  if (variant.startsWith('wordmark')) return 'wordmark';
  if (variant.startsWith('stacked-compact')) return 'stacked-compact';
  if (variant.startsWith('stacked')) return 'stacked';
  if (variant.startsWith('tagline')) return 'tagline';
  return 'horizontal';
}

function getDefaultAlt(group: LogoGroup): string {
  switch (group) {
    case 'symbol':
    case 'app-icon':
      return `${siteConfig.name} symbol`;
    case 'wordmark':
      return `${siteConfig.name} wordmark`;
    case 'tagline':
      return `${siteConfig.name} — ${siteConfig.tagline}`;
    default:
      return `${siteConfig.name} logo`;
  }
}

export function Logo({
  variant = 'dark',
  size = 'md',
  alt,
  loading = 'eager',
  fetchPriority,
  className = '',
}: LogoProps) {
  const src = LOGO_SRC_MAP[variant];
  const group = getLogoGroup(variant);
  const resolvedAlt = alt ?? getDefaultAlt(group);
  const dimensions = LOGO_DIMENSIONS_MAP[group];

  const classes = [
    'foster-logo',
    `foster-logo--${group}`,
    `foster-logo--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <img
      src={src}
      alt={resolvedAlt}
      width={dimensions.width}
      height={dimensions.height}
      loading={loading}
      fetchPriority={fetchPriority}
      className={classes}
      decoding="async"
      draggable={false}
    />
  );
}
