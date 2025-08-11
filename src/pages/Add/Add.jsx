import React, { useState } from "react";
import "./Add.css";
import { assets } from "../../assets/assets";
import { axiosInstance } from "../../lib/axios";
import { toast } from "react-toastify";

const Add = () => {
  const [image, setImage] = useState(null);
  const [data, setData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
  });

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!image) {
      toast.error("Please upload an image");
      return;
    }

    const formData = new FormData();
    formData.append("image", image); // must match upload.single("image") in backend
    formData.append("name", data.name.trim());
    formData.append("description", data.description.trim());
    formData.append("category", data.category);
    formData.append("price", data.price);

    try {
      console.log("Submitting:", [...formData.entries()]);

      const res = await axiosInstance.post("/api/food/add", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (res.status === 200 || res.status === 201) {
        toast.success(res.data.message);
      }
      // Reset form
      setData({ name: "", description: "", category: "", price: "" });
      setImage(null);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add product");
      console.error("Error adding food:", err.response?.data || err.message);
    }
  };

  return (
    <div className="add">
      <form onSubmit={onSubmitHandler} className="flex-col">
        {/* Image upload */}
        <div className="add-img-upload flex-col">
          <p>Upload Image</p>
          <label htmlFor="image">
            <img src={image ? URL.createObjectURL(image) : assets.upload_area} alt="Upload preview" />
          </label>
          <input
            id="image"
            type="file"
            hidden
            accept="image/png, image/jpeg"
            onChange={(e) => setImage(e.target.files[0])}
          />
        </div>

        {/* Product name */}
        <div className="add-product-name flex-col">
          <p>Product Name</p>
          <input
            name="name"
            value={data.name}
            onChange={onChangeHandler}
            type="text"
            placeholder="Enter product name"
            required
          />
        </div>

        {/* Description */}
        <div className="add-product-description flex-col">
          <p>Product Description</p>
          <textarea
            name="description"
            value={data.description}
            onChange={onChangeHandler}
            rows="6"
            placeholder="Enter product description"
          />
        </div>

        {/* Category and Price */}
        <div className="add-category-price">
          <div className="add-category flex-col">
            <p>Category</p>
            <select name="category" value={data.category} onChange={onChangeHandler} required>
              <option value="">Select category</option>
              <option value="Salad">Salad</option>
              <option value="Rolls">Rolls</option>
              <option value="Deserts">Deserts</option>
              <option value="Sandwich">Sandwich</option>
              <option value="Cake">Cake</option>
              <option value="Pure Veg">Pure Veg</option>
              <option value="Pasta">Pasta</option>
              <option value="Noodles">Noodles</option>
            </select>
          </div>

          <div className="add-price flex-col">
            <p>Add Price</p>
            <input
              name="price"
              value={data.price}
              onChange={onChangeHandler}
              type="number"
              min="0"
              placeholder="Price (₹)"
              required
            />
          </div>
        </div>

        <button type="submit" className="add-button">
          Add
        </button>
      </form>
    </div>
  );
};

export default Add;
