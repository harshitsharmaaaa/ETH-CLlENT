import { http, createConfig } from 'wagmi'
import { mainnet } from 'viem/chains'
import { injected } from 'wagmi/connectors'

export const config = createConfig({
  chains: [mainnet],
  connectors:[
    injected()
  ],
	  transports: {
	    [mainnet.id]: http("https://eth-mainnet.g.alchemy.com/v2/4JMlL6mq8ThhaZmbzZUJ2"),
  },
})