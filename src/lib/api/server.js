import { redirect } from "next/navigation";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export const serverFetch = async (path) => {
  const res = await fetch(`${baseUrl}${path}`);
  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || "Response Failed");
  }

  return result;
};

export const serverMutation = async (path, data, method = "POST") => {
  const res = await fetch(`${baseUrl}${path}`, {
    method: method,
    headers: {
      "Content-Type": "application/json",
    },
    // for reuseble like DELETE
    ...(data !== null && {
      body: JSON.stringify(data),
    }),
  });

  //   const result = await res.json();

  //   if (!res.ok) {
  //     throw new Error(result.message || "Response Failed");
  //   }

  //   return result;
  return handelStatusCode(res);
};

//handel 401, 403, 404
const handelStatusCode = (res) => {
  if (res.status === 401) {
    redirect("/unauthorized");
  } else if (res.status === 403) {
    redirect("/forbidden");
  }
  return res.json();
};
