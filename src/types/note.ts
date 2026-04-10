export interface Note {
    id: string,
    title: string,
    content: string,
    createdAd: string,
    updatedAd: string,
    tag: string
}
 
export interface NoteList { 
    notes: Note[],
    totalPages: number
}