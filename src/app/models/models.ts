export interface User {
  id: number;
  lastname: string;
  firstname: string;
  age: number;
}

// Membre tel que renvoyé par /associations et /associations/:id (sans id).
export interface Member {
  name: string;   // nom de famille
  firstname: string;
  age: number;
  role: string | null;
}

export interface Association {
  id: number;
  name: string;
  members: Member[];
}

export interface Role {
  idUser: number;
  idAssociation: number;
  name: string;
}

export interface Minute { 
    id: number; 
    date: string; 
    content: string; 
    voters: Member[]; 
}