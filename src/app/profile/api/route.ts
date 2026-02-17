// here  if you put both page.tsx and a route.tsx in the same folder
// route.ts will overpower page.tsx
// or it will provide an error: Conflicting route and page

// thus we create an api folder inside which we create the request handler


export async function GET() {
    return new Response("This is profile data")
}