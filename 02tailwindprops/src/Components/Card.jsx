import React from 'react'

function Card({ data }) {
    return (
        <div className="flex flex-col gap-6 p-7">
            {data.map((place, index) => (
                <div key={index} class="flex flex-col items-center gap-6 p-7 md:flex-row md:gap-8 rounded-2xl">
                    <div>
                        <img class="size-48 shadow-xl rounded-md" alt="{place.name}" src={place.src} />
                    </div>
                    <div class="flex-column items-center md:items-start">
                        <span class="text-2xl font-medium">{place.name}</span>{"  "}
                        <span class="font-medium text-sky-500">The Anti-Patterns</span>{"  "}
                        <span class="flex gap-2 font-medium text-gray-600 dark:text-gray-400">
                            <span>{place.place}</span>
                            <span>·</span>
                            <span>{place.year}</span>
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Card