import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import { SocketProvider } from "./providers/Socket";
import Room from "./Pages/Room";
import { PeerProvider } from "./providers/Peer";

function App() {
    return (
        <>
            <SocketProvider>
                <PeerProvider>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/room/:id" element={<Room />} />
                    </Routes>
                </PeerProvider>
            </SocketProvider>
        </>
    );
}

export default App;
