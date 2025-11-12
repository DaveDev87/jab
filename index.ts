import { serve } from "bun";
import indexHtml from "./static/index.html" with { type: "text" }
import fs from "node:fs"
import { filterByExtensions } from "./utils";

serve({
  port: 3000,
  fetch(req) {
    const url = new URL(req.url);

    // if (url.pathname === "/message") {
    //   return new Response(`<p class="p-2 bg-indigo-100 rounded">Hello from Bun + HTMX!</p>`, {
    //     headers: { "Content-Type": "text/html" }
    //   });
    // }

    return new Response("Ok", {
      headers: { "Content-Type": "text/html" }
    });
  },
  routes: {
    "/": () => {
        return new Response(indexHtml as never, {
            headers: { "Content-Type": "text/html" }
        });
    },
    "/message": () => {
        return new Response(`<p class="p-2 bg-indigo-100 rounded">Hello from Bunzz + HTMX!</p>`, {
            headers: { "Content-Type": "text/html" }
        });
    },
    "/path": () => {
        let folders = fs.readdirSync("/Users/davidrueda/Downloads")
        folders = filterByExtensions(folders, ['mp4']) 
        

        return new Response(JSON.stringify(folders), {
            headers: {"Content-Type": "text/html"}
        })
    }
  }
});

console.log("Server running at http://localhost:3000");
