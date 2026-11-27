"use client";

import useGetUser from "../hooks/useUser";

interface props {
  id: number;
}
export default function GetUser({ id }: props) {
  const { data, isPending } = useGetUser(id);
  if (isPending) return "loading";
  if (!data) return "no user in server";
  return (
    <>
      <p>{data?.email}</p>
      <p>{data?.password}</p>
    </>
  );
}