import conf from "../conf/conf";
import {Client,ID,Databases,Storage,Query} from "appwrite";

export class Service{
    client = new Client();
    databases;
    bucket;

    constructor(){
        this.client
            .setEndpoint(conf.appwriteurl)
            .setProject(conf.appwriteprojectid);
        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }

    async createpost ({title,slug,content,featuredimage,status,userId}){
        try {
           return await this.databases.createDocument(
            conf.appwritedatabaseid,
            conf.appwritecollectionid,
            slug,
            {
                title,
                content,
                featuredimage,
                status,
                userId,
            }
           ) 
        } catch (error) {
            console.log("Appwrite service :: getcurrentuser :: error", error);
        }
    }

    async updatepost({slug,title,content,featuredimage,status}){
        try {
            return await this.databases.updateDocument(
                conf.appwritedatabaseid,
                conf.appwritecollectionid,
                slug,
                {
                    title,
                    content,
                    featuredimage,
                    status,  
                }
            )
        } catch (error) {
            console.log("Appwrite service :: getcurrentuser :: error", error);
        }
    }

    async deletepost(slug){
        try {
            await this.databases.deleteDocument(
                conf.appwritedatabaseid,
                conf.appwritecollectionid,
                slug,
            )
            return true;
        } catch (error) {
            console.log("Appwrite service :: getcurrentuser :: error", error);
            return false;
        }
    }

    async getpost(slug){
        try {
           return await this.databases.getDocument(
            conf.appwritedatabaseid,
            conf.appwritecollectionid,
            slug,
           ) 
        } catch (error) {
            console.log("Appwrite service :: getcurrentuser :: error", error);
            return false;
        }
    }

    async getposts(queries = [Query.equal("status","active")]){
        try {
            return await this.databases.listDocuments(
                conf.appwritedatabaseid,
                conf.appwritecollectionid,
                queries,
            )
        } catch (error) {
            console.log("Appwrite service :: getcurrentuser :: error", error);
            return false;
        }
    }

    // file upload services

    async uploadfile(file) {
        try {
          return await this.bucket.createFile(
            conf.appwritebucketid,
            ID.unique(),
            file
          )  
        } catch (error) {
            console.log("Appwrite service :: getcurrentuser :: error", error);
            return false;
        }
    }

    async deletefile(fileId){
        try {
            return await this.bucket.deleteFile(
                conf.appwritebucketid,
                fileId
            )
            return true
        } catch (error) {
            console.log("Appwrite service :: getcurrentuser :: error", error);
            return false;
        }
    }

    getFilePreview(fileId){
        return this.bucket.getFilePreview(
            conf.appwritebucketid,
            fileId
        )
    }
}

const service = new Service()
export default service