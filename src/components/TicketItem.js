import React from 'react';

function TicketItem({ ticket }) {
    return (
        <div className={`ticket-item ${ticket.priority}`}>
            <h1>{ticket.title}</h1>
            <p>{ticket.description}</p>
        </div>
    );
}

export default TicketItem;