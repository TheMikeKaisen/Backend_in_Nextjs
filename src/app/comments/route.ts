
// GET() handler function

// NextRequest and NextResponse are types.
import type { NextRequest } from "next/server";
import { comments } from "./data";

export async function GET(request: NextRequest) {
    // fetch any query from url
    const searchQuery = request.nextUrl.searchParams;
    const query = searchQuery.get("query")

    const filteredData = query ? comments.filter((comment) => comment.text.includes(query)) : comments;
    return Response.json(filteredData)
} 

// POST() handler function
export async function POST(req: Request) {
    const comment = await req.json();
    const newComment = {
        id: comments.length + 1,
        text: comment.text
    }
    comments.push(newComment);

    return new Response(JSON.stringify(newComment), {

        // heades are metadata that are sent along request/response
        // tells frontend/backend what kind of data it is.
        // here, application/json tells the browser the response is a json data
        // if we do not pass it, frontend might not parse it correctly
        // better way to return a response: use NextResponse (automatically adds headers)
        // return new NextResponse.json(newComment, {status: 201})
        headers: {"Content-Type":"application/json"},
        status:201
    })
}