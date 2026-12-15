import { posts, services } from "./content";
import { focus, morePosts } from "./focus";
import { latestPosts } from "./latest";
import { auditService } from "./audit";
import { casaPosts } from "./casa";

export const allServices = [auditService, ...services, ...focus];
export const allPosts = [...casaPosts, ...latestPosts, ...morePosts, ...posts];
