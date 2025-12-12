import Image from "next/image";
import styles from "./page.module.css";
import Themetoggle from "@/components/shared/theme-toggle";
import { UserButton } from "@clerk/nextjs";

export default function Home() {
  return (
  <div className="p-5">
    <div className="w-100 gap-x-5 flex justify-end">
      <UserButton />
<Themetoggle />

    </div>
    <h1 className=" text-blue-500">Welcome to my page</h1>
  </div>
  );
}
