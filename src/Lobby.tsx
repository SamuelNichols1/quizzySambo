import { useEffect, useState, useRef } from 'react';
import './Lobby.css';
import {Quiz} from "./Quiz.ts";
import { useLocation } from 'react-router-dom';


const Lobby = () => {
    const location = useLocation();
    const quiz = useRef(new Quiz());
    const [tick, setTick] = useState(0);

    const params = new URLSearchParams(location.search);

    useEffect(() => {
        console.log("quiz Changed:", quiz);
        // subscribe to class updates
        quiz.current.onUpdate = () => setTick(t => t + 1);
    }, [quiz]);
    
    useEffect(() => {
        return () => {
            quiz.current.StopUpdateLoop();
        };
  }, [location]);

    useEffect(() => {
        console.log("tick Changed:", tick);
    }, [tick]);

    useEffect(() => {
        let roomCode: string | null = null;
        if (quiz.current.IsLocalStorageDataAvailable()) {
            quiz.current.LoadFromLocalStorage();
            roomCode = quiz.current.roomCode;
        }
        if (params.get('roomCode')) {
            roomCode = params.get('roomCode');
        }
        quiz.current = new Quiz(roomCode);
        quiz.current.FetchQuizData(roomCode);
        quiz.current.StartUpdateLoop();

    }, []);


    

    return (
        <div className="lobby-container">
            <h2>Lobby</h2>
            <h3>Roomcode: {quiz.current.roomCode ? quiz.current.roomCode : null}</h3>
            <div className="player-container">
                <h3>Players</h3>
                <div className='player-list'>
                    {quiz.current.users ? quiz.current.users.map((user, index) => (
                        <div className='player-item' key={index}>{user.name}</div>
                    )) : null}
                </div>
            </div>
        </div>
    );
};

export default Lobby;
