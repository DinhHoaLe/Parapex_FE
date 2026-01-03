const apiHttp = "http://localhost:8080";

export const callApiPost = async (endPoint, data) => {
  const req = await fetch(`${apiHttp}/${endPoint}`, {
    headers: {
      "Content-Type": "application/json",
    },
    method: "POST",
    body: JSON.stringify(data),
  });

  return handleResponse(req);
};

export const handleResponse = async (res) => {
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || "Something went wrong");
  }

  return await res.json();
};
