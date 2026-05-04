type NotificationCardProp={
    message:string;
}

function NotificationCard({message}:NotificationCardProp){
    return (
        <div>
            <h1>
                {message}
            </h1>
        </div>
    )
}
export default NotificationCard;