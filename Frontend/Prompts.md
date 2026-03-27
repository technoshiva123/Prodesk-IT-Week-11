# 🤖 AI Prompts Used - CineStream Fullstack Blog (Level 3)

1. **Schema Setup**: "I need to make a Mongoose schema for a blog post. It should take a title, content, and an image URL. How do I reference a User (authorId) inside it?"

2. **Image Upload Logic**: "I want users to upload images from the frontend. Is using Multer in Express the best way to handle this without cluttering my local server disk space?"

3. **Cloudinary Setup**: "Multer is intercepting the file now, but how do I send it to Cloudinary using my API keys? Show me how to configure Cloudinary and run the upload method."

4. **Buffer to Base64 Stream**: "How do I upload directly to Cloudinary from Multer's memory storage buffer? I want to convert the file into a base64 URI string and stream it."

5. **Fixing Crash (Schema Relaxing)**: "My database is crashing while fetching posts because old dummy data is missing the authorId. How do I relax the schema by making `authorId: required false` to bypass validation errors?"

6. **Sorting Data (Latest First)**: "I am writing a GET request to fetch all posts, but I want the newly created posts to appear right at the top of the feed (descending order by date)."

7. **PUT API with Image Conditionals**: "Help me write a PUT API to update a post. If the user uploads a new file, it should upload to Cloudinary. Otherwise, it should just update the text fields."

8. **CORS Policy Bypass**: "My React app is running on port 5173 and Node is on 5000. My Axios calls are failing due to a CORS block. How do I configure the `cors` middleware in `server.js`?"

9. **Backend Error Logging**: "If the image upload fails, how do I log the exact error details in my terminal? I want my try-catch block to log the error and send a clean 400 Bad Request to Axios."

10. **Object ID Validation Fix**: "MongoDB is throwing a CastError when saving an authorId. How do I check if the incoming body's authorId is a valid Hex MongoDB object ID before saving it?"