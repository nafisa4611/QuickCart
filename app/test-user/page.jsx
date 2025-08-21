'use client'

import { useUser } from "@clerk/nextjs";
import { useEffect } from "react";

export default function TestUser() {
  const { user } = useUser();

  useEffect(() => {
    console.log("Logged-in user:", user);
  }, [user]);

  return <div>{user ? `Hello ${user.firstName}` : "Not logged in"}</div>;
}
