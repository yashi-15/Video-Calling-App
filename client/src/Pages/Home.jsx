import React, { useCallback } from "react";
import { useSocket } from "../providers/Socket";
import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
    const { socket } = useSocket();

    const [emailId, setEmailId] = useState();
    const [roomId, setRoomId] = useState();

    const navigate = useNavigate();

    const handleJoinRoom = () => {
        socket.emit("join-room", { emailId: emailId, roomId: roomId });
    };

    const handleRoomJoined = useCallback(({ roomId }) => {
        navigate(`/room/${roomId}`);
    }, [navigate]);

    useEffect(() => {
        socket.on("joined-room", handleRoomJoined);
        return () => {
            socket.off("joined-room", handleRoomJoined);
        };
    }, [handleRoomJoined, socket]);

    return (
        <div className="w-screen h-screen p-20 border">
            <div className="flex flex-col gap-4 justify-center items-center">
                <input type="email" value={emailId} onChange={(e) => setEmailId(e.target.value)} className="border rounded-lg px-2 py-1" placeholder="Enter your email" />
                <input type="text" value={roomId} onChange={(e) => setRoomId(e.target.value)} className="border rounded-lg px-2 py-1" placeholder="Enter room code" />
                <button onClick={handleJoinRoom} className="bg-blue-300 px-4 py-2 rounded-2xl cursor-pointer">
                    Enter room
                </button>
            </div>
        </div>
    );
};

export default Home;
