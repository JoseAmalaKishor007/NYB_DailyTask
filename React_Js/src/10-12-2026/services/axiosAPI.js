import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com";

// GET API using Axios
export async function getUsersUsingAxios(searchText) {
  const response = await axios.get(API_URL + "/users", {
    params: {
      username: searchText === "" ? undefined : searchText
    }
  });

  // API Response Handling
  return response.data;
}