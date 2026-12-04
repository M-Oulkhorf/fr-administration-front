export interface User {
  id: number;
  lastname: string;
  firstname: string;
  age: number;
}

export interface Association {
  id: number;
  name: string;
  members: User[];
}

export interface Role {
  idUser: number;
  idAssociation: number;
  name: string;
}
