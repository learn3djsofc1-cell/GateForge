interface ChainLogoProps {
  chain: string;
  size?: number;
  className?: string;
  variant?: 'default' | 'tempo-t';
}

export default function ChainLogo({ chain, size = 20, className = '', variant = 'default' }: ChainLogoProps) {
  const isSolana = chain === 'solana';
  const src = isSolana
    ? '/solana-logo.png'
    : variant === 'tempo-t'
      ? '/tempo-logo-t.png'
      : '/tempo-logo.png';
  return (
    <img
      src={src}
      alt={isSolana ? 'Solana' : 'Tempo'}
      title={isSolana ? 'Solana' : 'Tempo'}
      width={size}
      height={size}
      className={`object-contain ${className}`}
    />
  );
}
