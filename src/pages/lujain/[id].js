export const getStaticPaths = async () =>
{
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await res.json();

    const paths = data.map(lujainItem => ({
        params: { id: lujainItem.id.toString() }
    }));

    return {
        paths,
        fallback: false
    };
};

export const getStaticProps = async (context) =>
{
    const id = context.params.id;
    const res = await fetch('https://jsonplaceholder.typicode.com/users/' + id);
    const data = await res.json();

    return {
        props: { Lujain: data }
    };
};

const Details = ({ Lujain }) =>
{
    return (
        <div>
            <h1>{Lujain.name}</h1>
            <p>{Lujain.email}</p>
            <p>{Lujain.website}</p>
        </div>
    );
};

export default Details;