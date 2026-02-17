import { ConvexProvider } from "convex/react";
import { convex } from "./lib/convex";
import { Home } from "./home";

export default function App() {
  return (
    <ConvexProvider client={convex}>
      <Home />
    </ConvexProvider>
  );
}
