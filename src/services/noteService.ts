import axios from "axios"
import type { Note } from "../types/note";
import type { NoteList } from "../types/noteList";

const NOTEHUB_TOKEN = import.meta.env.VITE_NOTEHUB_TOKEN

axios.defaults.baseURL = "https://notehub-public.goit.study/api/";

export const fetchNotes = async(note: string, page: number):Promise<NoteList> => {

    const options = {
        params: {
            search: note,
            page,
            perPage: 12,
        },
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${NOTEHUB_TOKEN}`
        }
    }
        

    const response = await axios.get<NoteList>("/notes", options);
    
    return response.data;
    
}

interface NewNote {
    title: string,
    content: string,
    tag: string
}

export const createNote = async (newNote: NewNote) => {
    
    const response = await axios.post<Note>("/notes", newNote, {headers: {
            accept: 'application/json',
            Authorization: `Bearer ${NOTEHUB_TOKEN}`
    }
    });
    console.log(response.data);
    
    return response.data;


}

export const deleteNote = async (noteId: string) => {

        const response = await axios.delete<Note>(`/notes/${noteId}`, {headers: {
            accept: 'application/json',
            Authorization: `Bearer ${NOTEHUB_TOKEN}`
    }
    });
    return response.data;
}