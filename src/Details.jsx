import React from "react";

export default function Details({name, age, email, phone, role, location, company}){
    return(
        <div className="card">
            <p>Name: {name}</p>
            <p>Age: {age}</p>
            <p>Email: {email}</p>
            <p>Phone: {phone}</p>
            <p>Role: {role}</p>
            <p>Location: {location}</p>
            <p>Company: {company}</p>
        </div>
    )
}