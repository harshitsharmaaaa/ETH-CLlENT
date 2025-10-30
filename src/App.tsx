import './App.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import {  WagmiProvider ,useConnect} from 'wagmi'
import { config } from './config'
import Account from './Account';

const clientProvider = new QueryClient();
function App() {

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider  client={clientProvider}>
    <WalletSHow/>
    <Account/>
    </QueryClientProvider>
    </WagmiProvider>
  )
}

function WalletSHow(){
  const { connectors, connect } = useConnect()

  return connectors.map((connector) => (
    <button key={connector.uid} onClick={() => connect({ connector })}>
      {connector.name}
    </button>
  ))
}

export default App
