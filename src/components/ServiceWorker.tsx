"use client";

import { useEffect } from "react";

export default function ServiceWorker() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then(() => {
          console.log("Service Worker Registered");
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }, []);

  return null;
}