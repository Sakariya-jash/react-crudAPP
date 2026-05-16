import axios from "axios";

const API = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const getdata = () => {
  return API.get("/posts");
};

export const deletedata = (id) => {
  return API.delete(`/posts/${id}`)
};

export const postdata=(post) => {
  return API.post("/posts", {post});
};

export const updatePost = (id , data) =>{
    return API.put(`posts/${id}` , data );
}
  