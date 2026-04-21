import React from "react";
import Details from "./Details";
import "./App.css";

export default function App(){
    const name = "Vivek";
    const age = 22;
    const email = "vivek@gmail.com";
    const phone = "9000786757";
    const role = "Software Engineer";
    const location = "Bangalore";
    const company = "Tech Company";

    const name2 = "Bhanu";
    const age2 = 23;
    const email2 = "bhanu@gmail.com";
    const phone2 = "9088786757";
    const role2 = "Software Engineer";
    const location2 = "Bangalore";
    const company2 = "Tech Company";

    const name3 = "Pavan";
    const age3 = 23;
    const email3 = "pavan@gmail.com";
    const phone3 = "9120786757";
    const role3 = "Software Engineer";
    const location3 = "Chennai";
    const company3 = "Tech Company";

    const name4 = "Nithin";
    const age4 = 24;
    const email4 = "nithin@gmail.com";
    const phone4 = "9120786757";
    const role4 = "Software Engineer";
    const location4 = "Salem";
    const company4 = "Tech Company";

    const name5 = "Suresh";
    const age5 = 22;
    const email5 = "suresh@gmail.com";
    const phone5 = "9125810757";
    const role5 = "Software Engineer";
    const location5 = "Hyderabad";
    const company5 = "Tech Company";

    return(
        <div className="container">
            <h1 className="title">Props Task</h1>
            <div className="cards">
                
                <Details className="card" name={name} age={age} email={email} phone={phone} role={role} location={location} company={company} />
                <Details className="card" name={name2} age={age2} email={email2} phone={phone2} role={role2} location={location2} company={company2} />
                <Details className="card" name={name3} age={age3} email={email3} phone={phone3} role={role3} location={location3} company={company3} />
                <Details className="card" name={name4} age={age4} email={email4} phone={phone4} role={role4} location={location4} company={company4} />
                <Details className="card" name={name5} age={age5} email={email5} phone={phone5} role={role5} location={location5} company={company5} />
            </div>
        </div>
    )

    


}