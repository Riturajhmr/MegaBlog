import conf from "../conf/conf";
import {Client,Account,ID} from "appwrite"

export class Authservice {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteurl)
            .setProject(conf.appwriteprojectid);
        this.account = new Account(this.client);
    }
    //for creating account first field should be unique id
    //second email and third password.
    async createacoount({email,password,name}) {
        try{
            const useraccount = await this.account.create(ID.unique(),email,password,name);
            if (useraccount) {
                //call another method 
                return this.login({email,password});
            }
            else{
                return useraccount;
            }
        } catch(error){
            throw error;
        }
    }

    async login({email,password}){
        try {
            //might be error in this
            return await this.account.createEmailPasswordSession
            (email,password);
        } catch (error) {
            throw error;
        }
    }

    async getcurrentuser(){
       try {
        return await this.account.get();
       } catch (error) {
        console.log("Appwrite service :: getcurrentuser :: error", error);
       } 
       return null;
    }

    async logout(){
        try {
            await this.account.deleteSessions();
        } catch (error) {
            console.log("Appwrite service :: getcurrentuser :: error", error); 
        }
    }
}

const authservice = new Authservice();

export default authservice