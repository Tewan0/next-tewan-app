import React from 'react'

export default function Page() {
  return (
    <div className="container mx-auto px-12 py-8 text-white text-3xl max-w-4xl">
      Lets Work <span className="text-orange-500">Together !</span>
      <h1 className="text-4xl font-bold mt-5">Hi From <span className="text-orange-500">Yourname</span> ,</h1>
      <h1 className="text-4xl font-bold">Interactive Designer & Fullstack</h1>
      <h1 className="text-4xl font-bold">Web Developer</h1>
      <p className="mt-5 text-sm font-light text-gray-500">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed asperiores quisquam, laborum officia repellat maxime mollitia nemo itaque reiciendis necessitatibus.
      </p>
      <div className="flex gap-20 mt-10">
        <div className="text-center">
          <h2 className="text-5xl  text-orange-500">3+</h2>
          <p className="text-sm font-light text-gray-500 mt-2">Years of Experience</p>
        </div>
        <div className="text-center">
          <h2 className="text-5xl  text-orange-500">10+</h2>
          <p className="text-sm font-light text-gray-500 mt-2">Projects Completed</p>
        </div>
      </div>
    </div>
  )
}
