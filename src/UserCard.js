import React from "react";

function UserCard(props){
    return(
        <div style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "16px",
            margin: "10px",
            width: "250px",
            textAlign: "center"
        }}>
            <h2>{props.name}</h2>
            <p>Age: {props.age}</p>
            <p>Profession: {props.profession}</p>
        </div>
    );
}

export default UserCard;