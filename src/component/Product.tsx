import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import type { Product } from "../types/product";

const UserProduct = () => {
  const [products, setProducts] = useState<Product[]>([]);

  const [name, setName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [price, setPrice] = useState<number>(0);
  const [stock, setStock] = useState<number>(0);
  const [category, setCategory] = useState<string>("");
  const [image_url, setImage_url] = useState<string>("");

  const [editingId, setEditingId] = useState<number | null>(null);

  //READ
  const fetchProducts = async () => {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      console.log(error);
      return;
    }

    setProducts(data);
    console.log("successsfully fetch data", data);
  };

  //CREATE
  const createProducts = async () => {
    if ((price && stock) == 0) {
      console.log("Error cannot be negative integer");
      return;
    }
    const { error } = await supabase.from("products").insert({
      name,
      image_url,
      description,
      price,
      stock,
      is_available: true,
      tags: ["new", "tech"],
      category,
    });

    if (error) {
      console.log(error);
      return;
    }

    setName("");
    setImage_url("");
    setDescription("");
    setPrice(0);
    setStock(0);
    setCategory("");
    fetchProducts();
  };

  // UPDATE

  const startEdit = (products: Product) => {
    setEditingId(products.id);
    setName(products.name);
    setImage_url(products.image_url);
    setDescription(products.description);
    setPrice(products.price);
    setStock(products.stock);
    setCategory(products.category);
  };

  const updateProduct = async () => {
    if (!editingId) return;

    const { error } = await supabase
      .from("products")
      .update({
        name,
        image_url,
        description,
        price,
        stock,
        is_available: true,
        tags: ["new", "tech"],
        category,
      })
      .eq("id", editingId);

    if (error) {
      console.log(error);
      return;
    }

    setName("");
    setImage_url("");
    setDescription("");
    setPrice(0);
    setStock(0);
    setCategory("");
    fetchProducts();
  };

  const deleteProduct = async (id: number) => {
    const { error } = await supabase.from("products").delete().eq("id", id);

    if (error) {
      console.log(error);
      return;
    }
    fetchProducts();
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      <h1>Create Read Update Delete Product</h1>

      <h1>Create product</h1>

      <input
        type="text"
        placeholder="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />
      <input
        type="text"
        placeholder="image"
        value={image_url}
        onChange={(e) => setImage_url(e.target.value)}
      />
      <br />

      <textarea
        placeholder="description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <br />
      <input
        type="number"
        placeholder="price"
        value={price}
        onChange={(e) => setPrice(Number(e.target.value))}
      />
      <br />
      <input
        type="number"
        placeholder="stock"
        value={stock}
        onChange={(e) => setStock(Number(e.target.value))}
      />
      <br />
      <input
        type="category"
        placeholder="category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <br />

      {editingId ? (
        <button onClick={updateProduct}>Update Products</button>
      ) : (
        <button onClick={createProducts}>Create Products</button>
      )}
      {products.map((product) => (
        <div
          key={product.id}
          style={{
            border: "1px solid gray",
            padding: 10,
            marginBottom: 10,
          }}
        >
          <h3>{product.name}</h3>
          <img src={product.image_url} alt={product.name} />
          <p>{product.description}</p>
          <p>{product.price}</p>
          <p>{product.stock}</p>
          <p>{product.is_available}</p>
          <p>{product.category}</p>
          <p>{product.created_at}</p>
          <button onClick={() => startEdit(product)}>Update product</button>
          <button onClick={() => deleteProduct(product.id)}>
            delete product
          </button>
        </div>
      ))}
    </div>
  );
};

export default UserProduct;
