
import './App.css'
import {TradeJournal} from './components/TradeJournal'
import { TradeProvider } from './state/TradeContext'

function App() {
 
  return (
    <TradeProvider>
      <TradeJournal />
    </TradeProvider>);
}

export default App
