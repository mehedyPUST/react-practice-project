export default function Issue({ issue }) {
    return (
        <div className=" card card-body shadow-md bg-white">
            <div className="border border-b-blue-200 p-4 space-y-2 ">
                <h1 className="font-bold text-[20px] line-clamp-1"> {issue.title} </h1>
                <h1 className="text-justify line-clamp-3">{issue.description} </h1>

                <div className="flex gap-1 items-center">
                    <button className="btn btn-primary"> {issue.labels[0]}</button>
                    {issue.labels[1]?.length > 0 ? (
                        <button className="btn btn-outline">{issue.labels[1]}</button>
                    ) : null}
                </div>
            </div>
        </div>
    )
}