import { Button } from "@/components/ui/button";
import { db } from "@/lib/db";
import UserButton from "@/modules/auth/components/user-button";
import Image from "next/image";

export default async function Home() {

  return (
   <div className="h-screen flex justify-center items-center">
    <Button className="h-10 w-40 text-2xl hover:scale-[20px]">
      Get Started --
    </Button>
    <UserButton/>
   </div>
  );
}
