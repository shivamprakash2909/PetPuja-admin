import React, { useEffect, useState } from "react";
import "./List.css";
import { toast } from "react-toastify";
import { axiosInstance } from "../../lib/axios";
const List = () => {
  const [list, setList] = useState([]);

  const fetchList = async () => {
    try {
      const res = await axiosInstance.get("/api/food/food-list");
      console.log(res.data);
      if (res.status === 200 || res.status === 201) {
        setList(res.data.data);
      }
    } catch (error) {
      console.error("Error fetching food list:", error);
      toast.error(error.response?.data?.message || "Failed to fetch food list");
    }
  };
  useEffect(() => {
    fetchList();
  }, []);
  const removeFood = async (foodId) => {
    try {
      const res = await axiosInstance.post(`/api/food/delete`, { _id: foodId });
      if (res.status === 200 || res.status === 201) {
        toast.success(res.data.message);
        setList((prev) => prev.filter((item) => item._id !== foodId));
      }
    } catch (error) {
      console.error("Error deleting food:", error);

      toast.error(error.response?.data?.message);
    }
  };
  return (
    <div className="list add flex-col">
      <p>Listed Food</p>
      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
        {list.map((item) => {
          return (
            <div className="list-table-format" key={item._id}>
              <img src={item.image.url} alt={item.name} />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>₹{item.price}</p>
              <p className="cursor" onClick={() => removeFood(item._id)}>
                X
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default List;
