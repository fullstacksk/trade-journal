
import './App.css'
import {TradeJournal} from './components/TradeJournal'
import { mockTrades } from './mockTradeData'

function App() {
 
  return <div className="flex justify-center items-center h-screen">
    <TradeJournal trades={mockTrades} />
  </div>
}

export default App
