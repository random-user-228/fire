import { books } from "../../../data/books";

export function GET() {
    return Response.json(books, {
        headers: {
            "Cache-Control": "no-store",
            "Access-Control-Allow-Origin": "*"
        }
    });
}