import { posts, services } from "./content";
import { focus, morePosts } from "./focus";
import { latestPosts } from "./latest";

export const allServices = [...services, ...focus];
export const allPosts = [...latestPosts, ...morePosts, ...posts];
