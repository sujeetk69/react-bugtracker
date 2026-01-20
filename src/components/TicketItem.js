import React from 'react';

function TicketItem({ ticket }) {
    function getPriorityClass(priority) {
        const priorityClasses = {
            1: 'priority-low',
            2: 'priority-medium',
            3: 'priority-high',
        };
        return priorityClasses[priority];
    }
    return (
        <div className={`ticket-item`}>
            <h1>{ticket.title}</h1>
            <p>{ticket.description}</p>
            <span className={`priority-dot ${getPriorityClass(ticket.priority)}`}></span>
        </div>
    );
}

export default TicketItem;