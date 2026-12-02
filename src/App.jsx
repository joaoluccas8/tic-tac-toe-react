import Board from './components/Board/Board';
import './App.css';

function App() {
  return (
    <main className="app">
      <h1>Jogo da Velha</h1>
      <p className="subtitle">Desafie um amigo!</p>

      <Board />
    </main>
  );
}

export default App;
