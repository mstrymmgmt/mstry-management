import { isDivision } from "./capabilities";
export const root = "/";
export function path(value: string) {
  const [route, fragment] = value.split("#", 2);
  if (route.startsWith("media/")) return "/institutional-media/" + route.slice(6) + ".jpg";
  const resource = route === "our-firm" ? "/about" : route === "framework" ? "/capabilities/framework" :
    route === "operational-capabilities" ? "/capabilities/operations" : isDivision(route) ? "/capabilities/" + route : "/" + route;
  return fragment ? resource + "#" + fragment : resource;
}
export const becomeClient = { label: "Become a Client", href: path("become-a-client") };
export const clientLogin = { label: "Client Login", href: path("client-login") };
