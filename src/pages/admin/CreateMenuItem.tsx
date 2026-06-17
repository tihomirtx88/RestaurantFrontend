import { useForm } from "react-hook-form";
import api from "../../api/axios";
import { toast } from "react-toastify";
import type { CreateMenuItemDto  } from "../../types/menu";
import { useState } from "react";
import ImageUpload from "../../components/ImageUpload";
import { getCategories } from "../../api/category";
import { useQuery } from "@tanstack/react-query";

function CreateMenuItem() {
  const { register, handleSubmit } = useForm<CreateMenuItemDto >();
  const [imageUrl, setImageUrl] = useState("");

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  const onSubmit = async (data: CreateMenuItemDto ) => {
    try {
      await api.post("/menu/", {
        ...data,
        image_url: imageUrl,
      });
      toast.success("Created!");
    } catch (error) {
      toast.error("Error");
      console.log(error);
    }
  };

  return (
    <div className="container py-5">
      <h2>Create Menu Item</h2>

      <form onSubmit={handleSubmit(onSubmit)}>

        <input
          {...register("name")}
          placeholder="Name"
          className="form-control my-2"
        />

        <textarea
          {...register("description")}
          placeholder="Description"
          className="form-control my-2"
        />

        <ImageUpload
          onUploaded={setImageUrl}
        />

        {imageUrl && (
          <img
            src={`http://localhost:5000${imageUrl}`}
            alt="preview"
            width={200}
            className="my-3 rounded"
          />
        )}

        <input
          type="number"
          step="0.01"
          {...register("price", {
            valueAsNumber: true,
          })}
          placeholder="Price"
          className="form-control my-2"
        />

        <select
          className="form-select my-2"
          {...register("category_id", {
            valueAsNumber: true,
          })}
        >
          <option value="">
            Select Category
          </option>

          {categories?.map((category) => (
            <option
              key={category.id}
              value={category.id}
            >
              {category.name}
            </option>
          ))}
        </select>

        <button className="btn btn-primary">Create</button>
        
      </form>
    </div>
  );
}

export default CreateMenuItem;
