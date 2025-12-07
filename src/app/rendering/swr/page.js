"use client";
import { useState } from "react";
import useSWR from "swr";

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function Page({ params }) {
  // const userId = params.userId;

  const [idIteratore, setIdIterator] = useState(0)

  const { data, error, isLoading } = useSWR(
    `https://jsonplaceholder.typicode.com/users`,
    fetcher
  );

  if (isLoading) return <p>Loading user...</p>;
  if (error) return <p>Failed to load user</p>;

  return (
    <div>
      <h1 className="font-bold text-[30px] text-center">User Details</h1>
      <div className="text-center">
        {
          data && data.map((data, index) => {
            return (
              <button
                onClick={() => setIdIterator(index)}
                className="border px-4 py-1 shadow me-2" key={data.index}>
                {index + 1}
              </button>
            )
          })
        }
      </div>
      {
        data &&
        (
          <div className=" p-4 border w-1/2 mx-auto mt-4">
            <h2>{data[idIteratore].id}</h2>
            <h2>{data[idIteratore].name}</h2>
            <p>Email: {data[idIteratore].email}</p>
            <p>Phone: {data[idIteratore].phone}</p>
            <p>Website: {data[idIteratore]?.website}</p>
            <p>Website: {data[idIteratore]?.address?.street}</p>
            <p>Website: {data[idIteratore]?.address?.suite}</p>
            <p>Website: {data[idIteratore]?.address?.city}</p>
            <p>Website: {data[idIteratore]?.address?.zipcode}</p>
          </div>
        )
      }
    </div>
  );
}
