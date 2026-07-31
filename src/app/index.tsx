import { useEffect } from "react";
import { useRouter } from "expo-router";
import { useAppContext } from "@/context/AppContext";

export default function Index() {
  const router = useRouter();
  const { name } = useAppContext();

  useEffect(() => {
    router.replace({ pathname: name ? "/home" : "/signup" } as any);
  }, [name, router]);

  return null;
}
