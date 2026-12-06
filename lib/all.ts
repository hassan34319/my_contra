import { posts, services } from "./content";
import { focus, morePosts } from "./focus";

export const allServices = [...services, ...focus];
export const allPosts = [...morePosts, ...posts];
