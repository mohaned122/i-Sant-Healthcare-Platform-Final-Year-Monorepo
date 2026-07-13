import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TreeNode } from 'primeng/api';

@Injectable()
export class NodeService {

    constructor(private http: HttpClient) { }

    remplirData(patientList:any[]/*,list: TreeNode<any>[]*/): TreeNode<any>[] {
        let objets: TreeNode<any>[] = []; // Initialize the array
        for (let i of patientList) {
            let objet: TreeNode<any> = {
                "data": {
                    "name": i.nom +" "+i.prenom,
                    "size": (new Date()).getDate()+"/"+(new Date()).getMonth()+"/"+(new Date()).getFullYear(),
                    "email":i.email,
                    "type": "Dossier"
                },
                "children": [
                    {
                        "data": {
                            "name": "dossier medical",
                            "size": "26/04/2002",
                            "email":i.email,
                            "lien": "/documentation",
                            "type": "pdf"
                        }
                    }
                ]
            };
            objets.push(objet);
        }
        return objets;
    }

    getListTree(){
        let list: TreeNode<any>[]=[];
        list.push({
            "data": {
                "name": "tahlil2",
                "size": (new Date()).getDate()+"/"+(new Date()).getMonth()+"/"+(new Date()).getFullYear(),
                "lien": "/documentation",
                "type": "pdf"
            }
        });
        list.push({
            "data": {
                "name": "tahlil2",
                "size": (new Date()).getDate()+"/"+(new Date()).getMonth()+"/"+(new Date()).getFullYear(),
                "lien": "/documentation",
                "type": "pdf"
            }
        });
        return list;
    }
}
//option
//{
//  "data": {
//      "name": "autre",
//      "size": (new Date()).getDate()+"/"+(new Date()).getMonth()+"/"+(new Date()).getFullYear(),
//      "type": "Dossier"
//  },
//  "children": this.getListTree()
//}
//{
//  "data": {
//      "name": "médicaments",
//      "email":i.email,
//      "size": (new Date()).getDate()+"/"+(new Date()).getMonth()+"/"+(new Date()).getFullYear(),
//      "lien": "/documentation",
//      "type": "pdf"
//  }
// }
