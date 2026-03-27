import { defineChain } from 'viem';
import { createConfig, http } from 'wagmi';
import { injected, coinbaseWallet } from 'wagmi/connectors';

export const tempo = defineChain({
  id: 4217,
  name: 'Tempo',
  nativeCurrency: {
    name: 'TEMPO',
    symbol: 'TEMPO',
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ['https://rpc.tempo.xyz'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Tempo Explorer',
      url: 'https://explorer.tempo.xyz',
    },
  },
});

export const wagmiConfig = createConfig({
  chains: [tempo],
  connectors: [
    injected(),
    coinbaseWallet({ appName: 'GateForge' }),
  ],
  transports: {
    [tempo.id]: http('https://rpc.tempo.xyz'),
  },
});
