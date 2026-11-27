"use client";
import useDeleteUser from "../hooks/useDeleteUser";
import Button from "@/shared/components/atoms/Button";
import { Trash } from "@/assets/Icons/Icons";
interface Props {
  id: number;
}
export default function DeteleUserbtn({ id }: Props) {
  const { isPending, mutate } = useDeleteUser();

  const handleDetele = () => {
    mutate(id, {
      onSuccess: () => {
        alert("تم حذف المستخدم بنجاح ");
      },
      onError: (error) => {
        alert("حدث خطا اثناء حذف المستخدم");
        console.log(error);
      },
    });
  };
  return (
    <button className="hover:ds-text-danger transition-colors"><Trash className="w-4 h-4" /></button>
  );
}
