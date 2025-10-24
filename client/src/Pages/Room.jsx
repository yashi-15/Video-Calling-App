import React, { useCallback, useRef, useState } from "react";
import { useSocket } from "../providers/Socket";
import { useEffect } from "react";
import { usePeer } from "../providers/Peer";

const Room = () => {
    const { socket } = useSocket();
    const { peer, createOffer, createAnswer, setRemoteAnswer, sendStream } = usePeer();

    const [myStream, setMyStream] = useState(null);
    const [remoteStream, setRemoteStream] = useState(null)
    const videoRef = useRef(null);

    const handleNewUserJoined = useCallback(
        async (data) => {     
            const { emailId } = data;
            console.log("New user joined here", emailId);
            const offer = await createOffer();
            socket.emit("call-user", { emailId, offer });
        },
        [createOffer, socket]
    );

    const handleIncommingCall = useCallback(
        async (data) => {
            const { from, offer } = data;
            console.log("incomming call from", from, offer);
            const answer = await createAnswer(offer);
            socket.emit("call-accepted", { emailId: from, answer });
        },
        [createAnswer, socket]
    );

    const handleCallAccepted = useCallback(
        async (data) => {
            const { answer } = data;
            console.log("call got accepted", answer);

            await setRemoteAnswer(answer);
        },
        [setRemoteAnswer]
    );

    const getUserMediaStream = useCallback(async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                audio: true,
                video: true,
            });
            sendStream(stream)
            setMyStream(stream);
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        } catch (err) {
            console.error("Error accessing media devices:", err);
        }
    }, [sendStream]);

    useEffect(() => {
        socket.on("user-joined", handleNewUserJoined);
        socket.on("incomming-call", handleIncommingCall);
        socket.on("call-accepted", handleCallAccepted);

        return () => {
            socket.off("user-joined", handleNewUserJoined);
            socket.off("incomming-call", handleIncommingCall);
            socket.off("call-accepted", handleCallAccepted);
        };
    }, [handleCallAccepted, handleIncommingCall, handleNewUserJoined, socket]);

    useEffect(() => {
        getUserMediaStream();
    }, []);

    return (
        <div className="w-screen h-screen bg-blue-200">
            <h1>Hey you are in room</h1>
            <video ref={videoRef} autoPlay playsInline muted className="w-80 h-48 bg-black rounded" />{" "}
        </div>
    );
};

export default Room;
