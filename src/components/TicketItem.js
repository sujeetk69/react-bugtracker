import React from 'react';
import * as TicketActionTypes from "../TicketActionTypes";

function TicketItem({ ticket, dispatch }) {

    const priorityClasses = {
        1: 'priority-low',
        2: 'priority-medium',
        3: 'priority-high',
    };

    return (
        <div className={`ticket-item`}>
            <div className={`priority-dot ${priorityClasses[ticket.priority]}`}></div>
            <h3>{ticket.title}</h3>
            <p>{ticket.description}</p>

            <button className={`button`}
                    onClick={() => dispatch({ type: TicketActionTypes.SET_EDITING_TICKET, payload: ticket })}>
                Update
            </button>
            <button className={`button`}
                    onClick={() => dispatch({ type: TicketActionTypes.DELETE_TICKET, payload: { id: ticket.id } })}>
                Delete
            </button>
        </div>
    );
}

export default TicketItem;