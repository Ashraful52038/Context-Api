import Login from "@/components/Login/page";
import Profile from "@/components/Profile/page";
import UserContextProvider from "@/contexts/UserContextProvider";

export default function Home() {
  return (
    <UserContextProvider>
    <h1>Hello World</h1>
    <Login/>
    <Profile/>
    </UserContextProvider>
  );
}
