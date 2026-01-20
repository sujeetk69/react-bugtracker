import React, { useState } from 'react';
import * as TicketActionTypes from "../TicketActionTypes";

export default function TicketForm({ dispatch }) {
    const [ title, setTitle ] = useState('');
    const [ description, setDescription ] = useState('');
    const [ priority, setPriority ] = useState('1');

    function clearForm() {
        setTitle('');
        setDescription('');
        setPriority('1');
    }

    function handleSubmit(e) {
        e.preventDefault();

        const ticketData = {
            id: crypto.randomUUID(),
            title: title,
            description: description,
            priority: priority
        };
        console.log(ticketData);
        dispatch({
            type: TicketActionTypes.CREATE_TICKET,
            payload: ticketData
        });

        clearForm();
    }

    const priorityLabels = {
        1: 'Low',
        2: 'Medium',
        3: 'High',
    }

    return (
        <div className="TicketForm">
            <h3>Create A Bug</h3>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Title</label>
                    <input type="text" className="form-input" value={title} onChange={e => setTitle(e.target.value)}/>
                </div>
                <div>
                    <label>Description</label>
                    <textarea type="text" className="form-input" value={description}
                              onChange={e => setDescription(e.target.value)}/>
                </div>
                <fieldset className="priority-fieldset">
                    <legend>Priority</legend>
                    {
                        Object.entries(priorityLabels).map(([ value, label ]) => (
                            <label key={value} className="priority-label">
                                <input type="radio"
                                       value={value}
                                       checked={priority === value}
                                       className="priority-input" onChange={e => setPriority(e.target.value)}/>
                                {label}
                            </label>
                        ))
                    }
                </fieldset>
                <button type="submit" className="button">Submit</button>
            </form>
        </div>
    )
}