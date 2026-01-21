import * as TicketActionTypes from '../TicketActionTypes';

export default function ticketReducer(state, action) {
    console.log(`action: ${JSON.stringify(action)}, state: ${JSON.stringify(state)}`);
    switch (action.type) {
        case TicketActionTypes.CREATE_TICKET:
            return {
                ...state,
                tickets: [ ...state.tickets, action.payload ],
            }
        case TicketActionTypes.UPDATE_TICKET:
            return {
                ...state,
                tickets: state.tickets.map(ticket => ticket.id === action.payload.id ? action.payload : ticket),
            }
        case TicketActionTypes.DELETE_TICKET:
            return {
                ...state,
                tickets: state.tickets.filter(ticket => ticket.id !== action.payload.id),
            }
        case TicketActionTypes.SET_EDITING_TICKET:
            return {
                ...state,
                editingTicket: action.payload,
            }
            case TicketActionTypes.CLEAR_EDITING_TICKET:
                return {
                    ...state,
                    editingTicket: null,
                }
        default:
            return state;
    }
}