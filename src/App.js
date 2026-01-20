import logo from './logo.svg';
import React, { useReducer } from "react";
import './App.css';
import './styles.css';
import TicketForm from "./components/TicketForm";
import ticketReducer from "./reducers/ticketReducer";

function App() {
    const [ state, dispatch ] = useReducer(ticketReducer, { tickets: [] });

    return (
        <div className="App">
            <div className="container">
                <TicketForm dispatch={dispatch}/>
            </div>
        </div>
    );
}

export default App;
