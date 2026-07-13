export class SignUp {
    // User properties (common to all user types)
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role: String; // Assuming Role is an enum or interface representing user roles
    cin: string; // Assuming cin is a unique identifier string
    genre: String; // Assuming Sexe is an enum or interface representing genders

    // Optional properties for specific user types (can be null)
    tel?: string; // Phone number
    dateNaissance?: string; // Date of birth
    adress?: string; // Address

    // Patient-specific properties (optional)
    taille?: number; // Height (meters, optional)
    poids?: number; // Weight (kilograms, optional)
    groupeSanguin?: String; // Blood group

    // Staff-specific properties
    speciality?: string; // Medical speciality
    num_bereau_ordre?: string; // Medical license number
    cnam?: string; // Insurance number
    certification?: string; // Certifications

    //admin-specific properties
    sal?:number;

}
