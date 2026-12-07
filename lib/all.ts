import { posts, services } from "./content";
import { focus, morePosts } from "./focus";
import { latestPosts } from "./latest";
import { auditService } from "./audit";

export const allServices = [auditService, ...services, ...focus];
export const allPosts = [...latestPosts, ...morePosts, ...posts];
