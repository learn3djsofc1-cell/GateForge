interface ChainLogoProps {
  chain: string;
  size?: number;
  className?: string;
}

export default function ChainLogo({ chain, size = 20, className = '' }: ChainLogoProps) {
  const isSolana = chain === 'solana';
  return (
    <img
      src={isSolana ? '/solana-logo.png' : '/tempo-logo.png'}
      alt={isSolana ? 'Solana' : 'Tempo'}
      width={size}
      height={size}
      className={`object-contain ${className}`}
    />
  );
}
