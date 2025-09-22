
/* Blog-Post Service , Uploading File Service ,Query for indexing,  Pagination and status (later on) */
import conf from "../conf/conf.js";
import { Client, Databases, ID, Query, Storage, Permission, Role } from "appwrite";


//Here we are mixing Storage and Database services
//This is not a good practice, but for simplicity, we are doing it here

export class BlogService {

    client = new Client();
    databases;
    storage;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl) // Your Appwrite Endpoint    
            .setProject(conf.appwriteProject); // Your project ID
        this.databases = new Databases(this.client);
        this.storage = new Storage(this.client);
    }

    // Method to create a new blog post
    async createBlogPost({ slug, title, content, userId, userid, featureImage, featuredImage, status }) {
        const normalizedUserId = typeof userid !== 'undefined' ? userid : userId;
        const normalizedFeaturedImage = typeof featuredImage !== 'undefined' ? featuredImage : featureImage;
        console.log("Creating blog post:", { slug, title, content, userid: normalizedUserId, featuredImage: normalizedFeaturedImage, status });
        try {
            const response = await this.databases.createDocument(
                conf.appwriteDatabase,
                conf.appwriteCollection,
                slug, /// Unique ID for the post, can be a slug or ID.unique()
                {
                    title,
                    content,
                    userid: normalizedUserId,
                    featuredImage: normalizedFeaturedImage,
                    status// e.g., 'draft', 'published'
                }
            );
            return response;
        } catch (error) {
            console.error("Appwrite Service :: create Post :: error", error);
            throw error;
        }
    }

    // Method to get a blog post by ID
    async getBlogPostById(slug) {
        try {
            const response = await this.databases.getDocument(
                conf.appwriteDatabase,
                conf.appwriteCollection,
                slug
            );
            return response;
        } catch (error) {
            console.error("Error fetching blog post:", error);
            return false; // Return false if the post is not found or an error occurs
        }
    }

    // Method to update a blog post
    async updateBlogPost(slug, { title, content, featureImage, featuredImage, status }) {
        try {
            const updateData = {
                title,
                content,
                status,
            };
            // Only include featuredImage if a new value is provided
            if (typeof featuredImage !== 'undefined') {
                updateData.featuredImage = featuredImage;
            } else if (typeof featureImage !== 'undefined') {
                updateData.featuredImage = featureImage;
            }

            const response = await this.databases.updateDocument(
                conf.appwriteDatabase,
                conf.appwriteCollection,
                slug,
                updateData
            );
            return response;
        } catch (error) {
            console.error("Error updating blog post:", error);
            throw error;
        }
    }

    // Method to delete a blog post
    async deleteBlogPost(slug) {
        try {
            await this.databases.deleteDocument(
                conf.appwriteDatabase,
                conf.appwriteCollection,
                slug
            );
            return true; // Return true on successful deletion
        } catch (error) {
            console.error("Appwrite service :: DeletePost :: Error:", error);
            return false; // Return false on failure
        }
    }

    // Method to list all blog posts with pagination
    async listBlogPosts(queries = [Query.equal('status', ['active'])]) {   //default query to get only published posts   only on index for filtering
        try {
            const response = await this.databases.listDocuments(
                conf.appwriteDatabase,
                conf.appwriteCollection,
                queries, // Array of queries for filtering

                /*      100, // Limit to 100 posts per page
                     0 // Offset for pagination */

            );
            return response.documents; // Return the list of blog posts
        } catch (error) {
            console.error("Error listing blog posts:", error);
            throw error;
        }
    }

    // Method to upload a feature image

    async uploadFeatureImage(file) {    // file should be a File object- blob
        try {
            const response = await this.storage.createFile(
                conf.appwriteBucket,
                ID.unique(),
                file,
                [
                    Permission.read(Role.any()),
                ]
            );
            return response; // Return the file information
        } catch (error) {
            console.error("Error uploading feature image:", error);
            return false; // Return false on failure
        }
    }
    
    // Method to delete a feature image by ID
    async deleteFeatureImage(fileId) {
        try {
            await this.storage.deleteFile(
                conf.appwriteBucket,
                fileId
            );
            return true; // Return the deletion confirmation
        } catch (error) {
            console.error("Error deleting feature image:", error);
            return false;
        }
    }

    // file URL for displaying images without transformations (works on all plans)
    getFilePreview(fileId) {
        if (!fileId) {
            return "";
        }
        const url = this.storage.getFileView(    //This was changed
            conf.appwriteBucket,
            fileId,
        );
        return typeof url === "string" ? url : url?.toString?.() || "";
    }

}

const blogService = new BlogService();
export default blogService;