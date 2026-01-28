import Chat from "@/components/custom/Chat";
import { fetchUser } from "@/redux/features/authentication/fetchUser";
import { useAppDispatch } from "@/redux/hooks";
import { useEffect } from "react";



const Home = () => {
    const dispatch = useAppDispatch();
      useEffect(() => {
        dispatch(fetchUser());
      }, [dispatch]);
    
  return (
    <section className="w-full">
      <Chat/>
    </section>
  )
}

export default Home