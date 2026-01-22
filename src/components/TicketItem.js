import React, { useContext } from 'react';
import * as TicketActionTypes from "../TicketActionTypes";
import userInfoContext from "../context/UserInfoContext";

function TicketItem({ ticket, dispatch }) {

    const { userInfo } = useContext(userInfoContext);

    const priorityClasses = {
        1: 'priority-low',
        2: 'priority-medium',
        3: 'priority-high',
    };

    return (
        <div className={`ticket-item`}>
            <div className={`priority-dot ${priorityClasses[ticket.priority]}`}></div>
            <h3>Issue: {ticket.title}</h3>
            <h4>Description:</h4> <p>{ticket.description}</p>
            <h4 className="ticket-metadata">Created At: {ticket.createdAt.toLocaleString()}</h4>
            <h4 className="ticket-metadata">Created By: {ticket.createdBy}</h4>

            <button className={`button`}
                    onClick={() => dispatch({ type: TicketActionTypes.SET_EDITING_TICKET, payload: ticket })}>
                Update
            </button>
            {userInfo.isAdmin && (
                <button className={`button`}
                        onClick={() => dispatch({ type: TicketActionTypes.DELETE_TICKET, payload: { id: ticket.id } })}>
                    Delete
                </button>
            )}
        </div>
    );
}

export default TicketItem;