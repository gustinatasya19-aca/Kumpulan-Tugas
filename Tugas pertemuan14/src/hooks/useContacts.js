
import { useEffect, useReducer, useCallback } from "react";
import initialContacts from "../data/contacts.json";

const initialState = {
    contacts: [],
    loading: true,
    error: null
};

function contactReducer(state, action) {
    switch (action.type) {

        case "LOAD_START":
            return {
                ...state,
                loading: true,
                error: null
            };

        case "LOAD_SUCCESS":
            return {
                contacts: action.payload,
                loading: false,
                error: null
            };

        case "LOAD_ERROR":
            return {
                ...state,
                loading: false,
                error: action.payload
            };

        case "ADD":
            return {
                ...state,
                contacts: [...state.contacts, action.payload]
            };

        case "EDIT":
            return {
                ...state,
                contacts: state.contacts.map(contact =>
                    contact.id === action.payload.id
                        ? action.payload
                        : contact
                )
            };

        case "DELETE":
            return {
                ...state,
                contacts: state.contacts.filter(
                    contact => contact.id !== action.payload
                )
            };

        default:
            return state;
    }
}

export default function useContacts() {

    const [state, dispatch] = useReducer(
        contactReducer,
        initialState
    );

    const loadContacts = useCallback(() => {

        dispatch({ type: "LOAD_START" });

        try {

            if (!Array.isArray(initialContacts)) {
                throw new Error("Data kontak tidak valid.");
            }

            dispatch({
                type: "LOAD_SUCCESS",
                payload: initialContacts
            });

        } catch (error) {

            dispatch({
                type: "LOAD_ERROR",
                payload: error.message
            });

        }

    }, []);

    useEffect(() => {
        loadContacts();
    }, [loadContacts]);

    const addContact = (contact) => {
        dispatch({
            type: "ADD",
            payload: {
                ...contact,
                id: Date.now()
            }
        });
    };

    const editContact = (contact) => {
        dispatch({
            type: "EDIT",
            payload: contact
        });
    };

    const deleteContact = (id) => {
        dispatch({
            type: "DELETE",
            payload: id
        });
    };

    return {
        ...state,
        addContact,
        editContact,
        deleteContact,
        retry: loadContacts
    };
}
