import { NextRequest, NextResponse } from "next/server"



export function middleware(request: NextRequest){
    if(request.nextUrl.pathname === "/profile"){
        // redirects to a different page. the url will also change
        // return NextResponse.redirect(new URL("/hello", request.nextUrl))

        // render a different page while keeping the same url
        return NextResponse.rewrite(new URL("/hello", request.nextUrl))
    }
}


