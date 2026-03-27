import { useState, useEffect } from 'react';
import localApi from '../api/localApi';
import { Trash2, Pencil, X, ImagePlus } from 'lucide-react';

export default function Blog() {
    const [posts, setPosts] = useState([]);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [editingPostId, setEditingPostId] = useState(null);

    const fetchPosts = async () => {
        setLoading(true);
        setError('');
        try {
            const { data } = await localApi.get('/posts');
            setPosts(data);
        } catch (err) {
            setError('Failed to fetch posts. Is your backend server running?');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleEditClick = (post) => {
        setEditingPostId(post._id);
        setTitle(post.title);
        setContent(post.content);
        setImage(null);
    };

    const cancelEdit = () => {
        setEditingPostId(null);
        setTitle('');
        setContent('');
        setImage(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title || !content) return alert("Please fill all fields!");

        try {
            const formData = new FormData();
            formData.append('title', title);
            formData.append('content', content);
            if (image) {
                formData.append('image', image);
            }

            if (editingPostId) {
                await localApi.put(`/posts/${editingPostId}`, formData);
                setEditingPostId(null);
            } else {
                formData.append('authorId', "69b83ffb3e4a5a272a74ebe2");
                await localApi.post('/posts', formData);
            }

            setTitle('');
            setContent('');
            setImage(null);
            fetchPosts();
        } catch (err) {
            console.error("Error saving post:", err);
            alert("Error saving post!");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this post?")) return;

        try {
            await localApi.delete(`/posts/${id}`);
            fetchPosts();
        } catch (err) {
            console.error("Error deleting post:", err);
        }
    };

    return (
        <div className="p-8 bg-gray-900 min-h-screen text-white">
            <h2 className="text-3xl font-bold mb-8 border-l-4 border-red-600 pl-4">Advanced Fullstack Blog (Level 3)</h2>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-gray-800 p-6 rounded-xl h-fit shadow-lg border border-gray-700">
                    <h3 className="text-xl font-bold mb-4 text-red-500">
                        {editingPostId ? "Edit Post" : "Create New Post"}
                    </h3>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <input
                            type="text"
                            placeholder="Post Title..."
                            className="p-3 bg-gray-700 rounded-lg border border-gray-600 focus:outline-none focus:border-red-500"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                        <textarea
                            placeholder="Write your content here..."
                            rows="5"
                            className="p-3 bg-gray-700 rounded-lg border border-gray-600 focus:outline-none focus:border-red-500 resize-none"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />

                        <div className="flex flex-col gap-2 p-3 bg-gray-700 rounded-lg border border-gray-600">
                            <label className="text-xs text-gray-400 font-semibold flex items-center gap-1">
                                <ImagePlus size={14} /> Post Thumbnail (Optional)
                            </label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setImage(e.target.files[0])}
                                className="text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-red-600 file:text-white hover:file:bg-red-700 cursor-pointer"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <button type="submit" className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition duration-300">
                                {editingPostId ? "Update Post" : "Publish Post"}
                            </button>

                            {editingPostId && (
                                <button
                                    type="button"
                                    onClick={cancelEdit}
                                    className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition duration-300"
                                >
                                    <X size={18} /> Cancel Edit
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                <div className="md:col-span-2">
                    <h3 className="text-xl font-bold mb-4 text-gray-300">Published Posts</h3>

                    {loading && <p className="text-red-500">Loading your database posts...</p>}
                    {error && <p className="text-red-400">{error}</p>}

                    {!loading && posts.length === 0 && (
                        <p className="text-gray-400">No posts found in MongoDB. Create your first one!</p>
                    )}

                    <div className="flex flex-col gap-4">
                        {posts.map((post) => (
                            <div key={post._id} className="bg-gray-800 p-6 rounded-xl flex justify-between items-start border border-gray-700 hover:border-red-500 transition duration-300">

                                {post.image && (
                                    <img
                                        src={post.image}
                                        alt="Thumbnail"
                                        className="w-24 h-24 object-cover rounded-lg mr-4 border border-gray-700"
                                    />
                                )}

                                <div className="flex-1 mr-4">
                                    <h4 className="text-xl font-bold text-white mb-2">{post.title}</h4>
                                    <p className="text-gray-400 whitespace-pre-line">{post.content}</p>
                                    {post.authorId && (
                                        <p className="text-xs text-gray-500 mt-2">
                                            Author: {typeof post.authorId === 'object' ? post.authorId.name : "Anonymous"}
                                        </p>
                                    )}
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleEditClick(post)}
                                        className="p-2 text-gray-400 hover:text-blue-500 hover:bg-gray-700 rounded-lg transition"
                                        title="Edit post"
                                    >
                                        <Pencil size={20} />
                                    </button>

                                    <button
                                        onClick={() => handleDelete(post._id)}
                                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-gray-700 rounded-lg transition"
                                        title="Delete post"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}