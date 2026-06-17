import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { getMenuItem, updateMenuItem } from "../../api/menu";
import { toast } from "react-toastify";
import type { UpdateMenuItem } from "../../types/menu";
import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getCategories } from "../../api/category";
import Loader from "../../components/Loader";
import ImageUpload from "../../components/ImageUpload";


function EditMenuItem() {
  const { id } = useParams();
  const { register, handleSubmit, reset } = useForm<UpdateMenuItem>();
  const [imageUrl, setImageUrl] = useState("");

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: item, isLoading } = useQuery({
    queryKey: ["menu", id],
    queryFn: () => getMenuItem(Number(id)),
    enabled: !!id,
  });

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  useEffect(() => {
    if (!item) return;

    reset({
      name: item.name,
      description: item.description,
      price: item.price,
      category_id: item.category_id,
    });

  }, [item, reset]);

  const updateMutation = useMutation({
    mutationFn: (data: UpdateMenuItem) => updateMenuItem(Number(id), data),

    onSuccess: () => {
      toast.success("Updated");

      queryClient.invalidateQueries({
        queryKey: ["menu"],
      });

      navigate("/admin/menu");
    },

    onError: () => {
      toast.error("Update failed");
    },
  });

  const onSubmit = (data: UpdateMenuItem) => {
    updateMutation.mutate({
      ...data,
      image_url: imageUrl || item?.image_url,
    });
  };

  if (isLoading) return <Loader />;

  const currentImage = imageUrl || item?.image_url;

  return (
    <div className="container py-5">
      <h2>Edit Item</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("name")} className="form-control my-2" />
        <textarea {...register("description")} className="form-control my-2" />
        <input
          type="number"
          step="0.01"
          {...register("price", { valueAsNumber: true })}
          className="form-control my-2"
        />
        <select
          className="form-select my-2"
          {...register("category_id", {
            valueAsNumber: true,
          })}
        >
          {categories?.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <ImageUpload onUploaded={setImageUrl} />

        {currentImage && (
          <img
            src={`http://localhost:5000${currentImage}`}
            alt="preview"
            width={200}
          />
        )}

        <button className="btn btn-primary">Update</button>
      </form>
    </div>
  );
}

export default EditMenuItem;
