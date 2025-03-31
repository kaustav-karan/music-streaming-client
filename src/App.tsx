import AudioPlayer from "./components/AudioPlayer";
import Playlist from "./components/Playlist";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="app">
        <h1>Music Player</h1>
        <Playlist />
        <AudioPlayer />
      </div>
    </QueryClientProvider>
  );
}

export default App;
