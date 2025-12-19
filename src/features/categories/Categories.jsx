import React from "react";

export default function Categories({ categories }) {
  const { data } = categories;
  // console.log(data);

  return (
      <section className="cards ">
      {data?.map((category) => (
        <div
          className={` relative rounded-sm bg-white shadow-md`}
          key={category._id}
        >
          <img
            src={category.image}
            alt={category.name}
            className="h-[250px] w-full"
          />
          <h3 className="my-1 text-2xl font-bold tracking-tight text-gray-400 capitalize">
            {category.slug}
          </h3>
        </div>
      ))}
    </section>
  );
}
