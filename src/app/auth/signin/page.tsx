"use client";

import { signIn, useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { useEffect } from "react";

function page() {
  const { data: session } = useSession();

  useEffect(() => {
    if (session) {
      console.log(session);

      redirect("/");
    }
  }, [session]);

  return (
    <div className="flex flex-col justify-between items-baseline h-full p-12">
      <button className="bg-amber-700 rounded-md px-4 py-2 cursor-pointer" onClick={() => signIn("azure-ad")}>
        Sign in with SSO
      </button>
    </div>
  );
}

export default page;
