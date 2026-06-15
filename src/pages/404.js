import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/router";

const NotFound = () => {
    const router = useRouter();

    useEffect(() => {
        const timer = setTimeout(() => {
            router.push('/');
        }, 3000);

        return () => clearTimeout(timer);
    }, [router]); 
    return (
        <div className="not-found">
            <h1>Ooooops..</h1>
            <h2>This Page Can't be found.</h2>
            <p>Go Back To <Link href="/">Home Page</Link></p>
        </div>
    );
}

export default NotFound;