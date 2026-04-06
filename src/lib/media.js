// frontend\src\lib\media.js
// export function getMediaUrl(path = "") {
//   // If no path, use placeholder from public folder
//   if (!path) return "/placeholder.png";

//   // Already absolute URL
//   if (path.startsWith("http")) return path;

//   // Remove leading slashes
//   const cleanPath = path.replace(/^\/+/, "");

//   // Base URL for backend
//   const base =
//     typeof window === "undefined"
//       ? process.env.DOCKER_ENV === "true"
//         ? "http://django_backend:8000"
//         : "http://localhost:8000"
//       : process.env.NEXT_PUBLIC_API_BASE?.replace(/\/api\/?$/, "") || "http://localhost:8000";

//   // Ensure /media/ prefix
//   const finalPath = cleanPath.startsWith("media/") ? cleanPath : `media/${cleanPath}`;

//   return `${base}/${finalPath}`;
// }




// frontend/src/lib/media.js
// frontend/src/lib/media.js
export function getMediaUrl(path = "") {
  if (!path) return "/placeholder.png";

  // Already absolute URL
  if (path.startsWith("http")) return path;

  // Remove leading slashes
  const cleanPath = path.replace(/^\/+/, "");

  // Base backend URL (from env or default localhost)
  const base =
    process.env.NEXT_PUBLIC_API_BASE?.replace(/\/api\/?$/, "") || "http://localhost:8000";

  // Ensure /media/ prefix
  const finalPath = cleanPath.startsWith("media/") ? cleanPath : `media/${cleanPath}`;

  return `${base}/${finalPath}`;
}
