export class Patient {
    taille: number;
    poids: number;
    groupeSanguin: string;
    staffList: any[];
    id: number;
    adresse: string;
    pass: string;
    prenom: string;
    nom: string;
    cin: string;
    tel: string;
    role: string;
    email: string;
    sexe: string;
    dateNaissance: Date;

    constructor(data: any) {
        this.taille = data.taille || 0;
        this.poids = data.poids || 0;
        this.groupeSanguin = data.groupeSanguin || "";
        this.staffList = data.staffList || [];
        this.id = data.id || 0;
        this.adresse = data.adresse || "";
        this.pass = data.pass || "";
        this.prenom = data.prenom || "";
        this.nom = data.nom || "";
        this.cin = data.cin || "";
        this.tel = data.tel || "";
        this.role = data.role || "";
        this.email = data.email || "";
        this.sexe = data.sexe || "";
        this.dateNaissance = data.dateNaissance || "";
    }
}
