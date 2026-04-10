import axios from "axios"
import type { NoteList } from "../types/note";



axios.defaults.baseURL = "https://notehub-public.goit.study/api/";

export const fetchNotes = async(note: string, page: number):Promise<NoteList> => {

    const NOTEHUB_TOKEN = import.meta.env.VITE_NOTEHUB_TOKEN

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