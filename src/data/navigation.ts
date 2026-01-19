import { NavItemType } from "@/shared/Navigation/NavigationItem";
import ncNanoId from "@/utils/ncNanoId";

export const MEGAMENU_TEMPLATES: NavItemType[] = [
  {
    id: ncNanoId(),
    href: "/#",
    name: "Home Page",
    children: [
      { id: ncNanoId(), href: "/", name: "AWH Company Home" },
      { id: ncNanoId(), href: "/home-1", name: "Marketplace" },
      { id: ncNanoId(), href: "/home-2", name: "Home 2", isNew: true },
    ],
  },
  {
    id: ncNanoId(),
    href: "/#",
    name: "Import & Export",
    children: [
      { id: ncNanoId(), href: "/import", name: "Import Pink Salt" },
      { id: ncNanoId(), href: "/export", name: "Export Products" },
      { id: ncNanoId(), href: "/home-1?category=pink-salt", name: "Browse Pink Salt" },
      { id: ncNanoId(), href: "/home-1?category=salt-ornaments", name: "Salt Ornaments" },
      { id: ncNanoId(), href: "/collection", name: "Import Categories" },
      { id: ncNanoId(), href: "/collection-2", name: "Export Categories" },
    ],
  },
  {
    id: ncNanoId(),
    href: "/#",
    name: "Products",
    children: [
      { id: ncNanoId(), href: "/product-detail", name: "Product Details" },
      { id: ncNanoId(), href: "/product-detail-2", name: "Product Details 2" },
      { id: ncNanoId(), href: "/cart", name: "Shopping Cart" },
      { id: ncNanoId(), href: "/checkout", name: "Checkout" },
      { id: ncNanoId(), href: "/search", name: "Search Products" },
      { id: ncNanoId(), href: "/account", name: "My Account" },
    ],
  },
  {
    id: ncNanoId(),
    href: "/#",
    name: "Company",
    children: [
      { id: ncNanoId(), href: "/about", name: "About AWH" },
      { id: ncNanoId(), href: "/contact", name: "Contact Us" },
      { id: ncNanoId(), href: "/blog", name: "Blog" },
      { id: ncNanoId(), href: "/blog-single", name: "Blog Single" },
      { id: ncNanoId(), href: "/login", name: "Login" },
      { id: ncNanoId(), href: "/signup", name: "Sign Up" },
    ],
  },
];

const OTHER_PAGE_CHILD: NavItemType[] = [
  {
    id: ncNanoId(),
    href: "/",
    name: "AWH Home",
  },
  {
    id: ncNanoId(),
    href: "/import",
    name: "Import Pink Salt",
  },
  {
    id: ncNanoId(),
    href: "/export",
    name: "Export Products",
  },
  {
    id: ncNanoId(),
    href: "/home-1",
    name: "Marketplace",
  },
  {
    id: ncNanoId(),
    href: "/home-2",
    name: "Home Demo 2",
  },
  {
    id: ncNanoId(),
    href: "/collection",
    name: "Products",
    type: "dropdown",
    children: [
      {
        id: ncNanoId(),
        href: "/collection",
        name: "All Products",
      },
      {
        id: ncNanoId(),
        href: "/home-1?category=pink-salt",
        name: "Pink Salt",
      },
      {
        id: ncNanoId(),
        href: "/home-1?category=salt-ornaments",
        name: "Salt Ornaments",
      },
      {
        id: ncNanoId(),
        href: "/collection-2",
        name: "Export Products",
      },
    ],
  },
  {
    id: ncNanoId(),
    href: "/product-detail",
    name: "Product Details",
  },
  {
    id: ncNanoId(),
    href: "/cart",
    name: "Shopping Cart",
  },
  {
    id: ncNanoId(),
    href: "/checkout",
    name: "Checkout",
  },
  {
    id: ncNanoId(),
    href: "/about",
    name: "Company",
    type: "dropdown",
    children: [
      {
        id: ncNanoId(),
        href: "/about",
        name: "About AWH",
      },
      {
        id: ncNanoId(),
        href: "/contact",
        name: "Contact Us",
      },
      {
        id: ncNanoId(),
        href: "/login",
        name: "Login",
      },
      {
        id: ncNanoId(),
        href: "/signup",
        name: "Sign Up",
      },
      {
        id: ncNanoId(),
        href: "/forgot-pass",
        name: "Forgot Password",
      },
    ],
  },
  {
    id: ncNanoId(),
    href: "/blog",
    name: "Blog",
    type: "dropdown",
    children: [
      {
        id: ncNanoId(),
        href: "/blog",
        name: "Blog",
      },
      {
        id: ncNanoId(),
        href: "/blog-single",
        name: "Blog Single",
      },
    ],
  },
];

export const NAVIGATION_DEMO_2: NavItemType[] = [
  {
    id: ncNanoId(),
    href: "/",
    name: "Home",
  },
  {
    id: ncNanoId(),
    href: "/import",
    name: "Import",
  },
  {
    id: ncNanoId(),
    href: "/export",
    name: "Export",
  },
  {
    id: ncNanoId(),
    href: "/home-1",
    name: "Marketplace",
  },
  {
    id: ncNanoId(),
    href: "/collection",
    name: "Products",
  },
  {
    id: ncNanoId(),
    href: "/#",
    name: "More",
    type: "megaMenu",
    children: MEGAMENU_TEMPLATES,
  },
  {
    id: ncNanoId(),
    href: "/search",
    name: "Explore",
    type: "dropdown",
    children: OTHER_PAGE_CHILD,
  },
];