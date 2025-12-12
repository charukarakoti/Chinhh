import Image from "next/image";
import styles from "./page.module.css";
import { Button } from "@/components/ui/button";
import Themetoggle from "@/components/shared/theme-toggle";

export default function Home() {
  return (
  <div className="p-5">
    <div className="w-100 flex justify-end">
<Themetoggle />

    </div>
    <h1 className=" text-blue-500">Welcome to my page</h1>
    <Button variant="destructive">Click Here</Button>
  </div>
  );
}
