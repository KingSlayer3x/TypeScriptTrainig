type userCardProps = {
    name: string;
};

export function UserCard({name}: userCardProps){
    return <h2>User: {name}</h2>
}