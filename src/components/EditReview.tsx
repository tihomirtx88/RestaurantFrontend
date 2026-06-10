import { useForm } from "react-hook-form";
import { updateReview } from "../api/review";
import { toast } from "react-toastify";
import type { UpdateReview } from "../types/review";

type Props = {
  reviewId: number;
};

function EditReview({ reviewId }: Props) {
  const { register, handleSubmit } = useForm();

  const onSubmit = async (data: UpdateReview) => {
    try {
      await updateReview(reviewId, data);

      toast.success("Updated");
    } catch {
      toast.error("Error updating");
    }
  };

  return (

    <form onSubmit={handleSubmit(onSubmit)}>
        
      <textarea {...register("comment")} className="form-control mb-2" />

      <input
        type="number"
        min="1"
        max="5"
        {...register("rating")}
        className="form-control mb-2"
      />

      <button className="btn btn-primary">Update</button>
    </form>
  );
}

export default EditReview;
