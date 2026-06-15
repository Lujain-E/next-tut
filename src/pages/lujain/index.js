import Link from 'next/link';
import styles from "@/styles/Jobs.module.css";

export const getStaticProps = async () =>
{
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await res.json();

    return {
        props: { lujains: data }
    };
};

const Lujain = ({ lujains }) =>
{
    return (
        <div>
            <h1>Lujain Directory</h1>
            {lujains.map(lujain => (
                // Add the href attribute right here:
                <Link href={'/lujain/' + lujain.id} key={lujain.id} className={styles.single}>
                    <div>
                        <h3>{lujain.name}</h3>
                        <p>{lujain.email}</p>
                    </div>
                </Link>
            ))}
        </div>
    );
};

export default Lujain;