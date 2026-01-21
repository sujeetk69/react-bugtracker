import logo from './logo.svg';
import React, { useReducer } from "react";
import './App.css';
import './styles.css';
import TicketForm from "./components/TicketForm";
import ticketReducer from "./reducers/ticketReducer";
import TicketList from "./components/TicketList";

function App() {
    const initialState = { tickets: [], editingTicket: null };
    const [ state, dispatch ] = useReducer(ticketReducer, initialState);

    return (
        <div className="App">
            <div className="container">
                <TicketForm dispatch={dispatch} editingTicket={state.editingTicket}/>

                {state.tickets.length && (<h2>All Tickets</h2>)}
                <TicketList tickets={state.tickets} dispatch={dispatch}/>
            </div>
        </div>
    );
}

export default App;
