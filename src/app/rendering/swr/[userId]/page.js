"use client";
import useSWR from "swr";

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function Page({ params }) {
    const userId = params.userId;

    const { data, error, isLoading } = useSWR(
        `https://jsonplaceholder.typicode.com/users/${userId}`,
        fetcher
    );

    if (isLoading) return <p>Loading user...</p>;
    if (error) return <p>Failed to load user</p>;

    return (
        <div>
            <h1 className="font-bold text-[30px] text-center">User Details</h1>
            {
                data &&
                (
                    <div className=" p-4 border w-1/2 mx-auto mt-4">
                        <h2>{data.id}</h2>
                        <h2>{data.name}</h2>
                        <p>Email: {data.email}</p>
                        <p>Phone: {data.phone}</p>
                        <p>Website: {data.website}</p>
                        <p>Website: {data.address.street}</p>
                        <p>Website: {data.address.suite}</p>
                        <p>Website: {data.address.city}</p>
                        <p>Website: {data.address.zipcode}</p>
                    </div>
                )
            }
        </div>
    );
}
