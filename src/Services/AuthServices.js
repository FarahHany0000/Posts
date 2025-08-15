import axios from "axios";

export async function send_data(payload) {
  try {
    const { data } = await axios.post(
      "https://linked-posts.routemisr.com/users/signup",
      payload
    );
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error sending data:", error);
    return error.response.data;
  }
}

export async function send_data_login(payload) {
  try {
    const { data } = await axios.post(
      "https://linked-posts.routemisr.com/users/signin",
      payload
    );
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error sending data:", error);
    return error.response.data;
  }
}

export async function get_posts() {
  try {
    const { data } = await axios.get(
      "https://linked-posts.routemisr.com/posts"
    );
    return data;
  } catch (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
}

export async function get_first_comment(postId) {
  try {
    const { data } = await axios.get(
      `https://linked-posts.routemisr.com/comments?post=${postId}&limit=1`
    );
    return data.comments?.[0] || null;
  } catch (error) {
    console.error("Error fetching first comment:", error);
    return null;
  }
}
