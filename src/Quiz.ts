export class Quiz {
  roomCode: string | null;
  users: any[];
  questions: any[];
  answers: any[];
  private updateIntervalId: number | null;

  constructor(data: any = {roomCode: null, users: [], questions: [], answers: []}) {
    this.roomCode = data.roomCode;
    this.users = data.users;
    this.questions = data.questions;
    this.answers = data.answers;
    this.updateIntervalId = null;
  }

  public onUpdate?: () => void;

  private notifyUpdate() {
    if (this.onUpdate) {
      try { this.onUpdate(); } catch { /* ignore subscriber errors */ }
    }
  }

  private ParseQuizData(data: any) {
    this.roomCode = data.roomCode;
    this.users = data.users;
    this.questions = data.questions;
    this.answers = data.answers;
  }



  public FetchQuizData = async (roomCode: string | null = this.roomCode, itr: number = 0) => {
    try {
        const response = await fetch(`http://localhost:3001/room/${encodeURIComponent(roomCode? roomCode : '')}`);
        const data = await response.json();
        console.log(`Quiz instance - Fetched lobby data: (Iteration ${itr})`, data);
        this.ParseQuizData(data);
        this.SaveToLocalStorage();
        this.notifyUpdate();

        return this;
    } catch (error) {
        console.error('Quiz instance - Error fetching lobby data:', error);
    }
  }

  public CreateRoom = async (name: string) => {
    try {
        const response = await fetch('http://localhost:3001/create-room', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({name: name}),
        });
        const data = await response.json();
        console.log('Quiz instance - Room created:', data);
        this.ParseQuizData(data);
        this.SaveToLocalStorage();
        this.notifyUpdate();

        return this;
    } catch (error) {
        console.error('Quiz instance - Error fetching create room endpoint:', error);
    }
  }

  public JoinRoom = async (name: string) => {
    try {
        const response = await fetch(`http://localhost:3001/room/${encodeURIComponent(this.roomCode ? this.roomCode : '')}/join`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({code: this.roomCode, name: name}),
        });
        const data = await response.json();
        console.log('Quiz instance - Joined room:', data);
        this.ParseQuizData(data);
        this.SaveToLocalStorage();
        this.notifyUpdate();

        return this;
    } catch (error) {
        console.error('Quiz instance - Error joining room:', error);
    }
  }

  public SaveToLocalStorage = () => {
    localStorage.setItem('quizData', JSON.stringify({
        roomCode: this.roomCode,
        users: this.users,
        questions: this.questions,
        answers: this.answers,
    }));
  }
  public IsLocalStorageDataAvailable = (): boolean => {
    const data = localStorage.getItem('quizData'); 
    return data !== null;
  }

  public LoadFromLocalStorage = () => {
    const data = localStorage.getItem('quizData'); 
    if (data) {
        this.ParseQuizData(JSON.parse(data));
    }
  }
  public StartUpdateLoop = (interval: number = 1000 ) => {
    this.updateIntervalId = setInterval(() => {
      this.FetchQuizData();
    }, interval);
  }

  public StopUpdateLoop = () => {
    if (this.updateIntervalId) clearInterval(this.updateIntervalId);
  }
}