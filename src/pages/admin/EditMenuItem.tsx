import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { getMenuItem, updateMenuItem } from "../../api/menu";
import { toast } from "react-toastify";
import type { UpdateMenuItem } from "../../types/menu";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getCategories } from "../../api/category";

type FormData = {
  name: string;
  price: number;
};

function EditMenuItem() {
  const { id } = useParams();
  const { register, handleSubmit, reset } = useForm<UpdateMenuItem>();
  const [imageUrl, setImageUrl] = useState("");
  
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: item, isLoading } = useQuery({
    queryKey: ["menu", id], 
    queryFn: () => getMenuItem(Number(id)),
    enabled: !!id
  });

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  useEffect(()=>{
    if (!item) return;

    reset({
      name: item.name,
      description: item.description,
      price: item.price,
      category_id: item.category_id,
    })

    setImageUrl(item.image_url);
    
  }, [item, reset])

  const onSubmit = async (data:FormData) => {
    try {
      await updateMenuItem(Number(id), data);
      toast.success("success updated");
    } catch (error) {
      toast.error("Error");
      console.log(error);
    }
  };

  return (
    <div className="container py-5">
      <h2>Edit Item</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("name")} className="form-control my-2" />
        <input {...register("price")} className="form-control my-2" />

        <button className="btn btn-primary">Update</button>
      </form>
    </div>
  );
}

export default EditMenuItem;
