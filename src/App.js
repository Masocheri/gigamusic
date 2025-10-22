import { BrowserRouter, Routes, Route } from "react-router-dom";
import Playlists from "./pages/Playlists";
import Explore from "./pages/Explore";
import MusicBar from "./components/musicBar";
import UserPlayList from "./components/userPlaylist";
import { useState } from "react";
import Authentication from "./components/authentication";

function App() {
  const [userPlaylistStatus, setUserPlaylistStatus] = useState(false);

  const [authStatus, setAuthStatus] = useState(false);

  const [menuStatus, setMenuStatus] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Playlists
              status={userPlaylistStatus}
              setStatus={setUserPlaylistStatus}
              setAuthStatus={setAuthStatus}
              menuStatus={menuStatus}
              setMenuStatus={setMenuStatus}
            />
          }
        />
        <Route
          path="/explore"
          element={
            <Explore
              setAuthStatus={setAuthStatus}
              menuStatus={menuStatus}
              setMenuStatus={setMenuStatus}
            />
          }
        />
      </Routes>

      <MusicBar menuStatus={menuStatus} />

      <UserPlayList
        status={userPlaylistStatus}
        setStatus={setUserPlaylistStatus}
      />

      <Authentication status={authStatus} setStatus={setAuthStatus} />
    </BrowserRouter>
  );
}

export default App;
