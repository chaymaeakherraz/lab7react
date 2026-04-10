import './App.css';
import JSXDemo from './JSXDemo';
import ButtonWithLogging from './ButtonWithLogging';
import DataLoader from './DataLoader';
import Counter from './Counter';

function App() {
  return (
    <div className="container">
      <h1 className="title">TP React Complet</h1>

      <section>
        <h2>JSX</h2>
        <JSXDemo />
      </section>

      <section>
        <h2>HOC</h2>
        <ButtonWithLogging
          label="Clique ici"
          onClick={() => alert("Button clicked")}
        />
      </section>

      <section>
        <h2>Render Props</h2>
        <DataLoader
          render={(data) => (
            <ul className="list">
              {data.map((name) => (
                <li key={name} className="item">
                  {name}
                </li>
              ))}
            </ul>
          )}
        />
      </section>

      <section>
        <h2>Counter</h2>
        <Counter />
      </section>
    </div>
  );
}

export default App;