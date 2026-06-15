import Head from "next/head";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import styles from "@/styles/Home.module.css"; // Next.js looks here for your classes!
import Navbar from "../../comps/Navbar";
import Footer from "../../comps/Footer";
import Link from 'next/link';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home()
{
  return (
    <>
    <Head>
<title>Lujain List | Home</title>
<meta name="keywords" content="lujain" />
    </Head>
    <div>
      <h1 className={styles.title}>Welcome Lujain</h1>
      <p className={styles.text}>hellooooooooooooooooooo</p>
      <Link href="/lujain" className={styles.btn}>
        see all
      </Link>
    </div>
    </>
  )
}