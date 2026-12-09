export interface Member {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  email: string;
  phone: string;
  image: string;
  company?: {
    title?: string;
    department?: string;
  };
}
