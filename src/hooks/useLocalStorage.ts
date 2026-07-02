import { useEffect, useState } from "react";
import { storage } from "../lib/storage";

export function useLocalStorage<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => storage.get(key, fallback));
  useEffect(() => storage.set(key, value), [key, value]);
  return [value, setValue] as const;
}
