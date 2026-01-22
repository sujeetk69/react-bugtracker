import React, { useContext, useEffect, useState } from 'react';
import * as TicketActionTypes from "../TicketActionTypes";
import UserInfoContext from "../context/UserInfoContext";

export default function TicketForm({ dispatch, editingTicket }) {
    const [ title, setTitle ] = useState('');
    const [ description, setDescription ] = useState('');
    const [ priority, setPriority ] = useState('1');

    const { userInfo } = useContext(UserInfoContext);

    console.log('editingTicket', editingTicket);
    useEffect(() => {
        if (editingTicket) {
            setTitle(editingTicket.title);
            setDescription(editingTicket.description);
            setPriority(editingTicket.priority);
        } else {
            clearForm();
        }

    }, [ editingTicket ]);


    function clearForm() {
        setTitle('');
        setDescription('');
        setPriority('1');
    }

    function handleSubmit(e) {
        e.preventDefault();

        const ticketData = {
            id: editingTicket ? editingTicket.id : crypto.randomUUID(),
            title: title,
            description: description,
            priority: priority,
            createdAt: new Date(),
            createdBy: `${userInfo.firstName} ${userInfo.lastName}`
        };
        // console.log(ticketData);
        dispatch({
            type: editingTicket ? TicketActionTypes.UPDATE_TICKET : TicketActionTypes.CREATE_TICKET,
            payload: ticketData
        });

        clearForm();
    }

    function handleCancelEdit(e) {
        e.preventDefault();
        dispatch({
            type: TicketActionTypes.CLEAR_EDITING_TICKET,
            payload: null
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
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Title</label>
                    <input
                        type="text"
                        className="form-input"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                    />
                </div>
                <div>
                    <label>Description</label>
                    <textarea
                        type="text"
                        className="form-input"
                        value={description}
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
                {
                    editingTicket && (<button className="button" onClick={handleCancelEdit}>Cancel Edit</button>)
                }
                <button type="submit" className="button">Submit</button>
            </form>
        </div>
    )
}