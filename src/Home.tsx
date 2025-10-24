import './Home.css'
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Quiz } from "./Quiz.ts";

const Home = () => {
    const navigate = useNavigate();
    const [name, setName] = useState<string>('');
    const [joinCode, setJoinCode] = useState<string>('');
    const [showNamePopup, setShowNamePopup] = useState<boolean>(true);
    const [showJoinPopup, setShowJoinPopup] = useState<boolean>(false);
    
    const HandleCreateRoom = async () => {
        if (!name) {
            setShowNamePopup(true);
            return;
        }
        try {
            const quiz = new Quiz();
            await quiz.CreateRoom(name);
            navigate(`/lobby?roomCode=${quiz.roomCode}`);
        } catch (error) {
            console.error('Error creating room:', error);
        }
    };

    const HandleSubmitName = (e: React.FormEvent) => {
        e.preventDefault();
        if (name) {
            setShowNamePopup(false);
        }
    };
    const HandleJoinRoom = async () => {
        if (!joinCode) {
            setShowJoinPopup(true);
            return;
        }
        const quiz = new Quiz({roomCode: joinCode});
        await quiz.JoinRoom(name);
        navigate(`/lobby?roomCode=${joinCode}`);
    };

    return (
        <div className="home-container">
            <h1 className="quizzy-title">Quizzy Sambo</h1>
            <div className="home-menu">
                <button className="start-quiz-button" onClick={HandleCreateRoom}>Create Room</button>
                <button className="settings-button" onClick={HandleJoinRoom}>Join Room</button>
            </div>
            {showNamePopup && (
                <div className="popup-overlay">
                    <div className="popup">
                        <h3>What is your name?</h3>
                        <form onSubmit={HandleSubmitName}>
                            <input
                                type="text"
                                value={name}
                                onChange={e => setName(e.target.value)}
                                placeholder="Enter your name"
                                autoFocus
                            />
                            <button type="submit">Submit</button>
                        </form>
                    </div>
                </div>
            )}
            {showJoinPopup && (
                <div className="popup-overlay">
                    <div className="popup">
                        <h3>What is the join code?</h3>
                        <form onSubmit={e => { e.preventDefault(); HandleJoinRoom(); }}>
                            <input
                                type="text"
                                maxLength={4}
                                value={joinCode}
                                onChange={e => setJoinCode(e.target.value.toUpperCase())}
                                placeholder="Enter the join code"
                                autoFocus
                            />
                            <button type="submit">Submit</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Home;