const API_URL = "https://jsonplaceholder.typicode.com/users";

// GET API using Fetch
export async function getUsersUsingFetch(searchText) {
  let url = API_URL;

  // Query Parameters
  if (searchText !== "") {
    const params = new URLSearchParams({
      username: searchText
    });

    url = API_URL + "?" + params.toString();
  }

  const response = await fetch(url);

  // Error Handling
  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  // API Response Handling
  const data = await response.json();

  return data;
}