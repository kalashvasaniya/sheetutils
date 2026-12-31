import { notFound } from "next/navigation";

// proxy.ts rewrites every unknown URL here. Calling notFound() while this page
// is prerendered bakes a real 404 status into the response, which a streamed
// notFound() on a dynamic route cannot do.
export default function Lost() {
  notFound();
}
