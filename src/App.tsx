import "./App.css";
import { Habit, Quote, Task, Time, Weather } from "./components";
import avatar from './assets/avatar.webp'
import { Sun } from "lucide-react";

function App() {
  return (
    <section className="app">
      <header className="header">
        <div className="logo">
          <Sun color='#7E59F5' fill="#7E59F5" />
          <h2>mémé</h2>
        </div>
        <div className="img-container"><img src={avatar} /></div>
      </header>
      <section className="card-grid">
        <Time />
        <Quote />
        <Weather />
        <Habit />
        <Task />
      </section>
    </section>
  );
}

export default App;
