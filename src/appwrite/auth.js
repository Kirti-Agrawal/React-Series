
/* Future Pfroof Code for any BAAS or DB */
import conf from "../conf/conf.js";
import { Client, Account, ID } from "appwrite";

export class AuthService{
    client = new Client();
    account;
    
    constructor(){

        this.client
            .setEndpoint(conf.appwriteUrl) // Your Appwrite Endpoint   
            .setProject(conf.appwriteProject); // Your project ID
                                   
        this.account = new Account(this.client);
    }

    async createAccount({email, password, name}) {
        try {
            const userAccount = await this.account.create(ID.unique(), email, password, name);
            if(userAccount) {
                console.log("Account created successfully:", userAccount);
                // Account creation automatically creates a session, so we just return the user data
                return userAccount;
            }
            else{
                console.log("Account creation failed");
                // Handle the case where account creation failed
                return userAccount;
                
            }
        } catch (error) {
            console.error("Error creating account:", error);
            throw error;
        }
    }

    // Method to login a user

    async login(email, password) {
        console.log(email, password)
        try {
            // Check if there's already an active session
            const currentUser = await this.getCurrentUser();
            if (currentUser) {
                console.log("User already logged in:", currentUser);
                return currentUser;
            }
            
            return await this.account.createEmailPasswordSession(email, password);
            
        } catch (error) {
            console.error("Error logging in:", error);
            throw error;
        }
    }

    // Method to logout a user
    async logout() {    
        try {
            const response = await this.account.deleteSessions();   // or delete current session
            console.log("User logged out successfully");
            // Optionally, you can also clear any local state or redirect the user
            return response;
        } catch (error) {
            console.error("Appwrite Service :: logout :: error", error);
            throw error;
        }
    }

    // Method to get the current user
    async getCurrentUser() {
        try {
            const user = await this.account.get();
            return user;
        } catch (error) {
            // This is expected when no user is logged in
            // Don't log as error since it's normal behavior
            console.log("No active session found - user not logged in");
            return null;
        }
    }

 
}

const authService = new AuthService();
//we can export any method easily : we created an object here 

export default authService;