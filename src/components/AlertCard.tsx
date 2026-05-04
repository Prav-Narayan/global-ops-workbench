type AlertCardProps={
title:string;
priority:"high" | "medium" | "low";
}

function AlertCard({title,priority}:AlertCardProps){

    return (
        <>
        <h1>
            {title}
        </h1>

        <p>{priority}</p>
        </>
    )

}

export default AlertCard;