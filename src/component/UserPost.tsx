import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import type { Post } from "../types/post";

const UserPost = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");

  const [editingId, setEditingId] = useState<number | null>(null);

  // READ
  const fetchPosts = async () => {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      console.log(error);
      return;
    }

    setPosts(data);
    console.log("success fetch data", data);
  };

  // CREATE
  const createPost = async () => {
    if (!title || !content) return;

    const { error } = await supabase.from("posts").insert({
      title,
      content,
    });

    if (error) {
      console.log(error);
      return;
    }

    setTitle("");
    setContent("");
    fetchPosts();
  };

  // UPDATE
  const updatePost = async () => {
    if (!editingId) return;

    const { error } = await supabase
      .from("posts")
      .update({
        title,
        content,
      })
      .eq("id", editingId);

    if (error) {
      console.log(error);
      return;
    }

    setEditingId(null);
    setTitle("");
    setContent("");
    fetchPosts();
  };

  const startEdit = (post: Post) => {
    setEditingId(post.id);
    setTitle(post.title);
    setContent(post.content);
  };

  const deletePost = async (id: number) => {
    const { error } = await supabase.from("posts").delete().eq("id", id);

    if (error) {
      console.log(error);
      return;
    }

    fetchPosts();
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div>
      <h1>Supabase CRUD Operation</h1>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />
      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      ></textarea>

      {editingId ? (
        <button onClick={updatePost}>Update Post</button>
      ) : (
        <button onClick={createPost}>Create Post</button>
      )}

      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            border: "1px solid gray",
            padding: 10,
            marginBottom: 10,
          }}
        >
          <h3>{post.title}</h3>
          <p>{post.content}</p>

          <button onClick={() => startEdit(post)}>Edit</button>
          <button onClick={() => deletePost(post.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default UserPost;
