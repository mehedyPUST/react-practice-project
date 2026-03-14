import { use } from "react";
import Issue from "./Issue";

export default function Data({ fetchData }) {
    const data = use(fetchData);
    const issues = data.data;
    console.log(issues);
    return (
        <div className="w-11/12 mx-auto grid grid-cols-3 gap-4 bg-green-50">


            {
                issues.map(issue => <Issue issue={issue} key={issue.id}></Issue>)
            }



        </div>
    )
}