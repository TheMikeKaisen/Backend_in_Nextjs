import { comments } from "../data";

export async function GET(_request: Request, {params}: {params: Promise<{id: string}>}){

    const {id} = await params;
    const comment = comments.find((comment) => comment.id == Number.parseInt(id))
    return Response.json(comment)
}


export async function PATCH(req: Request, {params}: {params: Promise<{id: string}>}) {
    const {id} = await params;
    const {updatedComment} = await req.json();
    const commentIdx = comments.findIndex((comment) => comment.id == Number.parseInt(id))

    // if commentIdx is -1, it means the comment with the given id was not found in the comments array
    if(commentIdx === -1) {
        return new Response("Comment not found", {status: 404})
    }
    comments[commentIdx].text = updatedComment;
    return new Response(JSON.stringify(updatedComment), {
        headers: {"Content-Type":"application/json"},
        status:200
    })
}


export async function DELETE(_request: Request, {params}: {params: Promise<{id: string}>}){
    const {id} = await params;

    const commentIdx = comments.findIndex((comment) => comment.id === Number.parseInt(id))
    const deletedItem = comments[commentIdx]
    comments.splice(commentIdx,1)
    return Response.json(deletedItem, {status: 200})

}