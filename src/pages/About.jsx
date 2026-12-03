const STACK = [
  ["React 18", "Component UI, hooks for state and side effects."],
  ["React Router 6", "Client-side routing between Weather, About and Contact with no page reloads."],
  ["Vite", "Dev server and production bundler."],
  ["Open-Meteo REST API", "Live temperature, humidity and conditions. Free and needs no API key."],
  ["Fetch + AbortController", "Asynchronous requests that are cancelled when you switch cities quickly."],
  ["localStorage", "Keeps your unit and theme choices across refreshes and restarts."],
];

export default function About() {
  return (
    <main className="page prose">
      <h1>About this app</h1>
      <p>Skyline is a small, client-side weather app. Everything runs in your browser; there is no backend.</p>
      <h2>Built with</h2>
      <ul className="stack">
        {STACK.map(([name, desc]) => (
          <li key={name}><strong>{name}</strong><span>{desc}</span></li>
        ))}
      </ul>
    </main>
  );
}
