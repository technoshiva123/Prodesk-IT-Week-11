# Research & Development Prompts

This file documents the technical queries and research path taken to complete Mission 11 (Level 3 - Image Uploads).

### Phase 1: Foundation & Security
- "How to securely connect Node.js to MongoDB Atlas using Mongoose and Dotenv?"
- "Best practices for storing database credentials in .env files and using .gitignore."

### Phase 2: Schema Design & CRUD
- "Designing a Mongoose schema for a blog post with title, content, and timestamp."
- "Handling asynchronous POST and GET requests in Express with try-catch blocks."

### Phase 3: Advanced Relationships 
- "Difference between embedding and referencing documents in Mongoose."
- "How to create a One-to-Many relationship between Users and Posts in MongoDB?"
- "Query for fetching the latest documents in Mongoose using .sort() and .limit()."

### Phase 4: Error Handling & Debugging
- "Fixing 'Cast to ObjectId failed' error in Mongoose when passing string IDs."
- "Handling 400 Bad Request using try-catch blocks and logging errors in the Node terminal."

### Phase 5: Cloud Asset Management (Level 3 Integration)
- "How to parse multipart/form-data using Multer middleware without saving files to local disk?"
- "Converting a Multer memory storage buffer into a Base64 data URI string for streaming."
- "Integrating the Cloudinary Node.js SDK to securely upload images using environment variables."
- "Dynamically updating a MongoDB document with a newly generated Cloudinary secure URL."
- "Relaxing Mongoose schema validations by setting required: false to prevent database crashes during asset testing."