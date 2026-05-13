import type {APIRoute} from "astro"

export const GET = (({params}) => {
	return new Response(params.page)
}) satisfies APIRoute
export function getStaticPaths() {
	return [{params: {page: "page"}}, {params: {page: "page/child"}}]
	// ENOTDIR: not a directory
	
	// Return the child page before the parent page to receive "EISDIR: illegal operation on a directory"
	// return [{params: {page: "page/subpage"}}, {params: {page: "page"}}]
} 