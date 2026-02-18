// here  if you put both page.tsx and a route.tsx in the same folder
// route.ts will overpower page.tsx
// or it will provide an error: Conflicting route and page

import { cookies, headers } from "next/headers";
import { type NextRequest } from "next/server";

// thus we create an api folder inside which we create the request handler


export async function GET(request: NextRequest) {

    // traditional way of accepting headers
    // const header = new Headers(request.headers);
    // const authHeader = header.get("Authorization")

    // modern NextJs way of creating headers
    const headersList = await headers();
    console.log(headersList.get("Authorization")) // pass something inside Authorization header from backend

    // method 1: to get a cookie
    console.log(request.cookies.get("theme"))

    const cookieStore = await cookies()
    cookieStore.set("resultsPerPage", "20");

    console.log(cookieStore.get("resultsPerPage"))



    return new Response("<h1>This is a header demo</h1>", {
        headers: {
            "Content-Type": "text/html",

            // method 1: to set cookies
            "Set-Cookie":"theme=dark",
        },
    })
}