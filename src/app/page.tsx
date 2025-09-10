"use client";

import { jwtDecode } from "jwt-decode";
import { getSession } from "next-auth/react";
import { useEffect, useState } from "react";
import ReactJson from "react-json-view";

export default function Home() {
  const [jwt, setJwt] = useState({});

  useEffect(() => {
    getSession().then((session) => {
      // @ts-ignore
      setJwt(jwtDecode(session?.accessToken) || {});
    });
  }, []);

  return <ReactJson src={jwt} />;
}
