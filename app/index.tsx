import { Redirect } from "expo-router";

export default function Index() {
  // Always go to loading first
  return <Redirect href="/loading" />;
}
