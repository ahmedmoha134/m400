import { useState } from "react";
import { ProgressProvider } from "./lib/store";
import { gameById } from "./games";
import { GameShell } from "./games/shell";
import { Certificate, Home, ProgressScreen } from "./screens";

type Screen =
  | { name: "home" }
  | { name: "progress" }
  | { name: "cert" }
  | { name: "game"; id: string };

function Root() {
  const [scr, setScr] = useState<Screen>({ name: "home" });

  if (scr.name === "game") {
    const game = gameById(scr.id);
    if (game) {
      return <GameShell key={game.id} game={game} onExit={() => setScr({ name: "home" })} />;
    }
  }
  if (scr.name === "progress") {
    return <ProgressScreen onBack={() => setScr({ name: "home" })} />;
  }
  if (scr.name === "cert") {
    return <Certificate onBack={() => setScr({ name: "home" })} />;
  }
  return (
    <Home
      onPlay={(id) => setScr({ name: "game", id })}
      onProgress={() => setScr({ name: "progress" })}
      onCert={() => setScr({ name: "cert" })}
    />
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <Root />
    </ProgressProvider>
  );
}
